import mongoose from "mongoose";
import Item from "../models/Item.js";

export async function listItems(req, res) {
  const { search = "", type, category, status } = req.query;
  const filter = {};
  if (["lost", "found"].includes(type)) filter.type = type;
  if (["open", "returned"].includes(status)) filter.status = status;
  if (category) filter.category = { $regex: category, $options: "i" };
  if (search.trim()) filter.$or = ["title", "description", "category", "location"]
    .map(key => ({ [key]: { $regex: search.trim(), $options: "i" } }));
  const items = await Item.find(filter).sort({ createdAt: -1 });
  res.json({ count: items.length, items });
}
export async function getItem(req, res) {
  if (!mongoose.isValidObjectId(req.params.id)) return res.status(400).json({ message: "Invalid item ID" });
  const item = await Item.findById(req.params.id);
  if (!item) return res.status(404).json({ message: "Item not found" });
  res.json(item);
}
export async function createItem(req, res) {
  const fields = ["type","title","category","description","location","date","contactName","contactEmail"];
  const missing = fields.filter(key => !String(req.body[key] ?? "").trim());
  if (missing.length) return res.status(400).json({ message: `Required fields: ${missing.join(", ")}` });
  if (!["lost","found"].includes(req.body.type)) return res.status(400).json({ message: "Type must be lost or found" });
  const item = await Item.create(req.body);
  res.status(201).json({ message: "Report created", item });
}
export async function updateItem(req, res) {
  if (!mongoose.isValidObjectId(req.params.id)) return res.status(400).json({ message: "Invalid item ID" });
  const item = await Item.findById(req.params.id);
  if (!item) return res.status(404).json({ message: "Item not found" });
  const allowed = ["type","title","category","description","location","date","contactName","contactEmail","imageUrl","status"];
  allowed.forEach(key => { if (req.body[key] !== undefined) item[key] = req.body[key]; });
  await item.save();
  res.json({ message: "Report updated", item });
}
export async function deleteItem(req, res) {
  if (!mongoose.isValidObjectId(req.params.id)) return res.status(400).json({ message: "Invalid item ID" });
  const item = await Item.findById(req.params.id);
  if (!item) return res.status(404).json({ message: "Item not found" });
  await item.deleteOne();
  res.json({ message: "Report deleted" });
}
export async function matches(req, res) {
  if (!mongoose.isValidObjectId(req.params.id)) return res.status(400).json({ message: "Invalid item ID" });
  const source = await Item.findById(req.params.id);
  if (!source) return res.status(404).json({ message: "Item not found" });
  const otherType = source.type === "lost" ? "found" : "lost";
  const candidates = await Item.find({ _id: { $ne: source._id }, type: otherType, status: "open",
    category: { $regex: `^${source.category}$`, $options: "i" } });
  const results = candidates.map(item => {
    const samePlace = item.location.toLowerCase() === source.location.toLowerCase();
    const words = source.title.toLowerCase().split(/\s+/).filter(w => w.length > 2);
    const similarName = words.some(w => item.title.toLowerCase().includes(w));
    return { item, score: 20 + (samePlace ? 50 : 0) + (similarName ? 30 : 0),
      reasons: ["Same category", ...(samePlace ? ["Same location"] : []), ...(similarName ? ["Similar name"] : [])] };
  }).sort((a,b) => b.score-a.score);
  res.json({ matches: results });
}