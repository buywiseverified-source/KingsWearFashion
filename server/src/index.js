import "dotenv/config"; // must be first so env is loaded before other modules read it
import express from "express";
import cors from "cors";
import helmet from "helmet";
import morgan from "morgan";
import cookieParser from "cookie-parser";
import rateLimit from "express-rate-limit";
import { fileURLToPath } from "node:url";
import { connectDB } from "./config/db.js";
import { storeSettings } from "./config/store.js";
import authRoutes from "./routes/auth.js";
import productRoutes from "./routes/products.js";
import orderRoutes from "./routes/orders.js";
import uploadRoutes from "./routes/upload.js";
import { errorHandler, notFound } from "./middleware/error.js";

const REQUIRED_ENV = ["MONGODB_URI", "JWT_SECRET", "GOOGLE_CLIENT_ID"];
const missingEnv = REQUIRED_ENV.filter((k) => !process.env[k]);

const app = express();
const origins = (process.env.CLIENT_URL || "http://localhost:3000").split(",").map((s) => s.trim());

app.set("trust proxy", 1);
app.use(helmet());
app.use(cors({ origin: origins, credentials: true }));
app.use(express.json({ limit: "1mb" }));
app.use(cookieParser());
if (process.env.NODE_ENV !== "test") app.use(morgan("dev"));

app.get("/", (req, res) => res.json({ name: "KingsWearFashion API", health: "/api/health" }));
app.get("/api/health", (req, res) => res.json({ ok: missingEnv.length === 0, missingEnv }));

// Make sure config is present and the database is connected before any API route runs.
app.use("/api", async (req, res, next) => {
  if (missingEnv.length)
    return res.status(500).json({ message: `Server misconfigured: missing ${missingEnv.join(", ")}` });
  try {
    await connectDB();
    next();
  } catch (err) {
    console.error("MongoDB connection failed:", err.message);
    res.status(503).json({ message: "Database unavailable" });
  }
});

// Limits per IP address. On Vercel each serverless instance keeps its own count, so these
// slow down abuse rather than enforce an exact limit.
const limiter = (limit, windowMinutes, message) =>
  rateLimit({
    windowMs: windowMinutes * 60 * 1000,
    limit,
    standardHeaders: "draft-7",
    legacyHeaders: false,
    message: { message },
  });
app.use("/api", limiter(300, 15, "Too many requests, please try again shortly"));
app.use("/api/auth/google", limiter(20, 15, "Too many sign-in attempts, please wait 15 minutes"));
app.post("/api/orders", limiter(10, 60, "Too many orders from this connection, please try again later"));

// Public pricing settings (delivery fee, free-delivery threshold, VAT rate) for the cart and checkout.
app.get("/api/settings", (req, res) => res.json(storeSettings()));

app.use("/api/auth", authRoutes);
app.use("/api/products", productRoutes);
app.use("/api/orders", orderRoutes);
app.use("/api/upload", uploadRoutes);

app.use(notFound);
app.use(errorHandler);

// Vercel and the tests import the app; only `node src/index.js` (npm start / npm run dev) listens on a port.
const runDirectly = process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1];
if (runDirectly && !process.env.VERCEL) {
  if (missingEnv.length) {
    console.error(`Missing required env var(s): ${missingEnv.join(", ")}. Copy .env.example to .env.`);
    process.exit(1);
  }
  const PORT = process.env.PORT || 5000;
  connectDB()
    .then(() => app.listen(PORT, () => console.log(`API listening on http://localhost:${PORT}`)))
    .catch((err) => {
      console.error("Failed to connect to MongoDB:", err.message);
      process.exit(1);
    });
}

export default app;
