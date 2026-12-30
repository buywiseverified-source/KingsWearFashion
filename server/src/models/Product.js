import mongoose from "mongoose";

const imageSchema = new mongoose.Schema(
  { url: { type: String, required: true }, publicId: { type: String, required: true } },
  { _id: false }
);

// Keep in sync with client/src/lib/categories.ts
export const CATEGORIES = ["suits", "shirts", "accessories", "african-attire"];

const productSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    slug: { type: String, required: true, unique: true, lowercase: true },
    description: { type: String, default: "" },
    price: { type: Number, required: true, min: 0 },
    category: { type: String, enum: CATEGORIES, required: true },
    sizes: [{ type: String }],
    colors: [{ type: String }],
    images: [imageSchema],
    stock: { type: Number, default: 0, min: 0 },
    featured: { type: Boolean, default: false },
    // Set by the seed script, so re-seeding can remove its own sample products without touching real ones
    sample: { type: Boolean, default: false },
  },
  { timestamps: true }
);

productSchema.index({ name: "text", description: "text" });

export default mongoose.model("Product", productSchema);
