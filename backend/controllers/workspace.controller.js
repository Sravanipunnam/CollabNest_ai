import Workspace from "../models/Workspace.js";
import Task from "../models/Task.js";
import User from "../models/User.js";

function canAccess(ws, userId) {
  return ws.owner.equals(userId) || ws.members.some((m) => m.equals(userId));
}

export async function list(req, res) {
  const items = await Workspace.find({
    $or: [{ owner: req.user._id }, { members: req.user._id }],
  }).sort("-updatedAt");
  res.json(items);
}

export async function create(req, res) {
  const { name, description } = req.body;
  if (!name) return res.status(400).json({ message: "Name is required" });
  const ws = await Workspace.create({
    name,
    description,
    owner: req.user._id,
    members: [req.user._id],
  });
  res.status(201).json(ws);
}

export async function getOne(req, res) {
  const ws = await Workspace.findById(req.params.id)
    .populate("owner", "name email avatar")
    .populate("members", "name email avatar");
  if (!ws) return res.status(404).json({ message: "Workspace not found" });
  if (!canAccess(ws, req.user._id)) return res.status(403).json({ message: "Forbidden" });
  res.json(ws);
}

export async function update(req, res) {
  const ws = await Workspace.findById(req.params.id);
  if (!ws) return res.status(404).json({ message: "Workspace not found" });
  if (!ws.owner.equals(req.user._id)) return res.status(403).json({ message: "Only owner can update" });
  const { name, description } = req.body;
  if (name) ws.name = name;
  if (description !== undefined) ws.description = description;
  await ws.save();
  res.json(ws);
}

export async function remove(req, res) {
  const ws = await Workspace.findById(req.params.id);
  if (!ws) return res.status(404).json({ message: "Workspace not found" });
  if (!ws.owner.equals(req.user._id)) return res.status(403).json({ message: "Only owner can delete" });
  await Task.deleteMany({ workspace: ws._id });
  await ws.deleteOne();
  res.json({ message: "Workspace deleted" });
}

export async function addMember(req, res) {
  const { email } = req.body;
  const ws = await Workspace.findById(req.params.id);
  if (!ws) return res.status(404).json({ message: "Workspace not found" });
  if (!ws.owner.equals(req.user._id)) return res.status(403).json({ message: "Only owner can invite" });
  const user = await User.findOne({ email });
  if (!user) return res.status(404).json({ message: "User with that email not found" });
  if (ws.members.some((m) => m.equals(user._id))) {
    return res.status(409).json({ message: "Already a member" });
  }
  ws.members.push(user._id);
  await ws.save();
  res.json(ws);
}
