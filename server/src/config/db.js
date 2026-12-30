import mongoose from "mongoose";

let connecting = null;

/**
 * Connects once and reuses the connection. On Vercel each serverless instance
 * keeps module state between requests, so this avoids reconnecting every call.
 */
export function connectDB(uri = process.env.MONGODB_URI) {
  if (!uri) return Promise.reject(new Error("MONGODB_URI is not set"));
  if (mongoose.connection.readyState === 1) return Promise.resolve(mongoose.connection);
  if (!connecting) {
    mongoose.set("strictQuery", true);
    connecting = mongoose
      .connect(uri, { serverSelectionTimeoutMS: 10000 })
      .then((m) => {
        console.log(`MongoDB connected: ${m.connection.host}`);
        return m.connection;
      })
      .catch((err) => {
        connecting = null; // allow a retry on the next request
        throw err;
      });
  }
  return connecting;
}
