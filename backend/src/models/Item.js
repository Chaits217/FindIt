import mongoose from "mongoose";
const itemSchema = new mongoose.Schema({
  type: { type: String, enum: ["lost", "found"], required: true },
  title: { type: String, required: true, trim: true, minlength: 2, maxlength: 80 },
  category: { type: String, required: true, trim: true },
  description: { type: String, required: true, trim: true, minlength: 5, maxlength: 1000 },
  location: { type: String, required: true, trim: true, maxlength: 120 },
  date: { type: Date, required: true },
  contactName: { type: String, required: true, trim: true },
  contactEmail: { type: String, required: true, lowercase: true, trim: true,
    match: /^[^\s@]+@[^\s@]+\.[^\s@]+$/ },
  imageUrl: { type: String, trim: true, default: "",
    validate: v => !v || /^https?:\/\/.+/i.test(v) },
  status: { type: String, enum: ["open", "returned"], default: "open" }
}, { timestamps: true });
export default mongoose.model("Item", itemSchema);