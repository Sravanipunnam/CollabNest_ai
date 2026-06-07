import Task from "../models/Task.js";
import Workspace from "../models/Workspace.js";

async function assertMember(workspaceId, userId) {
  const ws = await Workspace.findById(workspaceId);
  if (!ws) return { error: { status: 404, message: "Workspace not found" } };
  const ok = ws.owner.equals(userId) || ws.members.some((m) => m.equals(userId));
  if (!ok) return { error: { status: 403, message: "Forbidden" } };
  return { ws };
}

export async function listByWorkspace(req, res) {
  const { error } = await assertMember(req.params.workspaceId, req.user._id);
  if (error) return res.status(error.status).json({ message: error.message });
  const tasks = await Task.find({ workspace: req.params.workspaceId })
    .populate("assignedTo", "name email avatar")
    .populate("createdBy", "name email")
    .sort("-createdAt");
  res.json(tasks);
}

export async function create(req, res) {
  const { workspace, title, description, priority, status, deadline, assignedTo } = req.body;
  if (!workspace || !title) return res.status(400).json({ message: "workspace and title required" });
  const { error } = await assertMember(workspace, req.user._id);
  if (error) return res.status(error.status).json({ message: error.message });
  const task = await Task.create({
    workspace,
    title,
    description,
    priority,
    status,
    deadline,
    assignedTo: assignedTo || null,
    createdBy: req.user._id,
  });
  res.status(201).json(task);
}

export async function update(req, res) {
  const task = await Task.findById(req.params.id);
  if (!task) return res.status(404).json({ message: "Task not found" });
  const { error } = await assertMember(task.workspace, req.user._id);
  if (error) return res.status(error.status).json({ message: error.message });
  const fields = ["title", "description", "priority", "status", "deadline", "assignedTo"];
  fields.forEach((f) => {
    if (req.body[f] !== undefined) task[f] = req.body[f];
  });
  await task.save();
  res.json(task);
}

export async function remove(req, res) {
  const task = await Task.findById(req.params.id);
  if (!task) return res.status(404).json({ message: "Task not found" });
  const { error } = await assertMember(task.workspace, req.user._id);
  if (error) return res.status(error.status).json({ message: error.message });
  await task.deleteOne();
  res.json({ message: "Task deleted" });
}
