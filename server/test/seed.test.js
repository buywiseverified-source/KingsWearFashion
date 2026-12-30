// Runs the real seed script against a throwaway in-memory MongoDB. Run with: npm test
import { after, before, test } from "node:test";
import assert from "node:assert/strict";
import { execFile } from "node:child_process";
import { promisify } from "node:util";
import { fileURLToPath } from "node:url";
import { MongoMemoryServer } from "mongodb-memory-server";
import mongoose from "mongoose";

const run = promisify(execFile);
const seedScript = fileURLToPath(new URL("../src/seed.js", import.meta.url));

let mongo, uri, Product;

before(async () => {
  mongo = await MongoMemoryServer.create();
  uri = mongo.getUri("kwf-seed-test");
  ({ default: Product } = await import("../src/models/Product.js"));
  await mongoose.connect(uri);
});

after(async () => {
  await mongoose.disconnect();
  await mongo?.stop();
});

// The script's dotenv never overrides MONGODB_URI set here, so server/.env's real database is never used.
const seed = () => run(process.execPath, [seedScript], { env: { ...process.env, MONGODB_URI: uri } });

test("seeding replaces the old photo catalogue with formal wear and keeps Admin products", async () => {
  await Product.create([
    {
      name: "Old Dashiki",
      slug: "old-dashiki",
      price: 649,
      category: "african-attire",
      images: [{ url: "https://images.unsplash.com/photo-1", publicId: "seed/1" }],
    },
    // Created in Admin: no photos and no sample flag, so it must survive
    { name: "Real Product", slug: "real-product", price: 100, category: "suits" },
  ]);

  const { stdout } = await seed();
  assert.match(stdout, /removed 1 old sample products/);

  assert.equal(await Product.countDocuments({ slug: "old-dashiki" }), 0);
  assert.equal(await Product.countDocuments({ slug: "real-product" }), 1);

  const samples = await Product.find({ sample: true }).lean();
  assert.ok(samples.length >= 15);
  assert.ok(samples.every((p) => p.images.length === 0), "sample products have no pictures");
  assert.ok(samples.every((p) => p.category !== "african-attire"), "sample catalogue is formal wear");
  assert.ok(samples.every((p) => p.colors.length > 0), "every product has a colour to draw");
  assert.ok(samples.some((p) => p.category === "shirts"));
});

test("re-seeding is idempotent", async () => {
  const before = await Product.countDocuments();
  const { stdout } = await seed();
  assert.match(stdout, /removed 0 old sample products/);
  assert.equal(await Product.countDocuments(), before);
});
