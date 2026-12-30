// API tests against a throwaway in-memory MongoDB. Run with: npm test
// Nothing here touches your real database, Google, Cloudinary or email.
import { after, before, describe, test } from "node:test";
import assert from "node:assert/strict";
import { MongoMemoryServer } from "mongodb-memory-server";

let mongo, server, base, Product, Order, User, jwt;
let customerToken, adminToken;
let suit, dashiki;

// Set env BEFORE importing the app: dotenv never overrides variables that already exist,
// so values from server/.env (your real database, SMTP) are ignored here.
before(async () => {
  mongo = await MongoMemoryServer.create();
  Object.assign(process.env, {
    NODE_ENV: "test",
    MONGODB_URI: mongo.getUri("kwf-test"),
    JWT_SECRET: "test-secret",
    GOOGLE_CLIENT_ID: "test.apps.googleusercontent.com",
    CLIENT_URL: "http://localhost:3000",
    SMTP_HOST: "", // emails off
    STORE_EMAIL: "",
    SHIPPING_FEE: "100",
    FREE_SHIPPING_THRESHOLD: "1500",
    VAT_RATE: "0.15",
    ADMIN_EMAILS: "",
  });

  const { default: app } = await import("../src/index.js");
  ({ default: Product } = await import("../src/models/Product.js"));
  ({ default: Order } = await import("../src/models/Order.js"));
  ({ default: User } = await import("../src/models/User.js"));
  ({ default: jwt } = await import("jsonwebtoken"));
  const { connectDB } = await import("../src/config/db.js");
  await connectDB();

  [suit, dashiki] = await Product.create([
    { name: "Navy Suit", slug: "navy-suit", price: 3499, category: "suits", sizes: ["40"], stock: 5 },
    { name: "Dashiki", slug: "dashiki", price: 649, category: "african-attire", sizes: ["M"], stock: 10 },
  ]);
  const customer = await User.create({ googleId: "g1", email: "c@example.com", name: "Customer" });
  const admin = await User.create({ googleId: "g2", email: "a@example.com", name: "Admin", role: "admin" });
  customerToken = jwt.sign({ sub: customer._id.toString() }, "test-secret");
  adminToken = jwt.sign({ sub: admin._id.toString() }, "test-secret");

  server = app.listen(0);
  await new Promise((r) => server.once("listening", r));
  base = `http://127.0.0.1:${server.address().port}/api`;
});

after(async () => {
  server?.close();
  const mongoose = (await import("mongoose")).default;
  await mongoose.disconnect();
  await mongo?.stop();
});

async function call(path, { token, method = "GET", body } = {}) {
  const res = await fetch(base + path, {
    method,
    headers: {
      "Content-Type": "application/json",
      ...(token && { Authorization: `Bearer ${token}` }),
    },
    body: body && JSON.stringify(body),
  });
  return { status: res.status, body: await res.json().catch(() => null) };
}

const address = {
  fullName: "Customer",
  phone: "0820000000",
  line1: "1 Main Road",
  city: "Johannesburg",
  postalCode: "2000",
  country: "South Africa",
};
const placeOrder = (items, token = customerToken) =>
  call("/orders", { method: "POST", token, body: { items, shippingAddress: address } });
const stockOf = async (p) => (await Product.findById(p._id)).stock;

describe("public API", () => {
  test("health reports no missing env", async () => {
    const r = await call("/health");
    assert.equal(r.status, 200);
    assert.deepEqual(r.body, { ok: true, missingEnv: [] });
  });

  test("settings expose delivery fee, threshold and VAT", async () => {
    const r = await call("/settings");
    assert.equal(r.status, 200);
    assert.equal(r.body.shippingFee, 100);
    assert.equal(r.body.freeShippingThreshold, 1500);
    assert.equal(r.body.vatRate, 0.15);
  });

  test("products list, filter, slug lookup and 404", async () => {
    assert.equal((await call("/products")).body.total, 2);
    assert.equal((await call("/products?category=suits")).body.items[0].slug, "navy-suit");
    assert.equal((await call("/products/dashiki")).body.price, 649);
    assert.equal((await call("/products/nope")).status, 404);
  });

  test("unknown route is 404", async () => {
    assert.equal((await call("/nope")).status, 404);
  });
});

describe("auth and permissions", () => {
  test("google sign-in rejects missing and invalid credentials", async () => {
    assert.equal((await call("/auth/google", { method: "POST", body: {} })).status, 400);
    assert.equal((await call("/auth/google", { method: "POST", body: { credential: "x" } })).status, 401);
  });

  test("me requires a session", async () => {
    assert.equal((await call("/auth/me")).status, 401);
    assert.equal((await call("/auth/me", { token: customerToken })).body.user.email, "c@example.com");
  });

  test("only admins can create products or list all orders", async () => {
    const body = { name: "X", price: 1, category: "suits" };
    assert.equal((await call("/products", { method: "POST", token: customerToken, body })).status, 403);
    assert.equal((await call("/orders", { token: customerToken })).status, 403);
    assert.equal((await call("/orders", { token: adminToken })).status, 200);
  });

  test("products must use a current category", async () => {
    const body = { name: "Old", price: 1, category: "men" };
    assert.equal((await call("/products", { method: "POST", token: adminToken, body })).status, 400);
  });

  test("shirts is a valid category", async () => {
    const body = { name: "Test Shirt", slug: "test-shirt", price: 899, category: "shirts" };
    const r = await call("/products", { method: "POST", token: adminToken, body });
    assert.equal(r.status, 201);
    await Product.deleteOne({ slug: "test-shirt" });
  });
});

describe("orders: totals, delivery and VAT", () => {
  test("small order pays the delivery fee; VAT is included, not added", async () => {
    const r = await placeOrder([{ productId: dashiki._id, quantity: 1, size: "M" }]);
    assert.equal(r.status, 201);
    assert.equal(r.body.subtotal, 649);
    assert.equal(r.body.shippingFee, 100);
    assert.equal(r.body.total, 749);
    assert.equal(r.body.vat, 97.7); // 749 - 749/1.15
  });

  test("order at or above the threshold gets free delivery", async () => {
    const r = await placeOrder([{ productId: suit._id, quantity: 1, size: "40" }]);
    assert.equal(r.status, 201);
    assert.equal(r.body.shippingFee, 0);
    assert.equal(r.body.total, 3499);
  });

  test("prices come from the database, not the client", async () => {
    const r = await placeOrder([{ productId: dashiki._id, quantity: 1, price: 1 }]);
    assert.equal(r.body.subtotal, 649);
  });

  test("cannot order more than is in stock", async () => {
    const r = await placeOrder([{ productId: suit._id, quantity: 99 }]);
    assert.equal(r.status, 400);
  });
});

describe("orders: status changes and stock", () => {
  test("cancelling returns stock once, and a cancelled order can't be reopened", async () => {
    const before = await stockOf(dashiki);
    const order = (await placeOrder([{ productId: dashiki._id, quantity: 3 }])).body;
    assert.equal(await stockOf(dashiki), before - 3);

    const set = (status) =>
      call(`/orders/${order._id}/status`, { method: "PATCH", token: adminToken, body: { status } });

    assert.equal((await set("paid")).status, 200);
    assert.equal(await stockOf(dashiki), before - 3, "non-cancel status changes don't touch stock");

    const cancelled = await set("cancelled");
    assert.equal(cancelled.status, 200);
    assert.equal(cancelled.body.status, "cancelled");
    assert.equal(await stockOf(dashiki), before, "stock returned");

    assert.equal((await set("cancelled")).status, 200, "repeat cancel is a no-op");
    assert.equal(await stockOf(dashiki), before, "stock not returned twice");

    assert.equal((await set("paid")).status, 400, "cannot reopen");
  });

  test("two cancels at the same time return stock only once", async () => {
    const before = await stockOf(suit);
    const order = (await placeOrder([{ productId: suit._id, quantity: 2 }])).body;
    const cancel = () =>
      call(`/orders/${order._id}/status`, { method: "PATCH", token: adminToken, body: { status: "cancelled" } });
    await Promise.all([cancel(), cancel(), cancel()]);
    assert.equal(await stockOf(suit), before);
  });

  test("rejects unknown statuses and bad ids", async () => {
    const order = (await placeOrder([{ productId: dashiki._id, quantity: 1 }])).body;
    const r = await call(`/orders/${order._id}/status`, { method: "PATCH", token: adminToken, body: { status: "lost" } });
    assert.equal(r.status, 400);
    assert.equal((await call("/orders/123", { token: customerToken })).status, 400);
  });

  test("customers see only their own orders", async () => {
    const mine = (await call("/orders/mine", { token: customerToken })).body;
    assert.ok(mine.length > 0);
    assert.ok(mine.every((o) => o.user === mine[0].user));
  });
});
