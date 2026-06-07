import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import api from "../services/api.js";

const COLUMNS = [
  { key: "todo", label: "To Do" },
  { key: "in_progress", label: "In Progress" },
  { key: "done", label: "Done" },
];

export default function WorkspaceDetail() {
  const { id } = useParams();
  const [ws, setWs] = useState(null);
  const [tasks, setTasks] = useState([]);
  const [form, setForm] = useState({ title: "", description: "", priority: "medium", deadline: "" });
  const [memberEmail, setMemberEmail] = useState("");

  async function load() {
    const [{ data: w }, { data: t }] = await Promise.all([
      api.get(`/workspaces/${id}`),
      api.get(`/tasks/workspace/${id}`),
    ]);
    setWs(w); setTasks(t);
  }
  useEffect(() => { load(); }, [id]);

  async function createTask(e) {
    e.preventDefault();
    if (!form.title.trim()) return;
    await api.post("/tasks", { ...form, workspace: id, deadline: form.deadline || null });
    setForm({ title: "", description: "", priority: "medium", deadline: "" });
    load();
  }

  async function updateStatus(taskId, status) {
    await api.put(`/tasks/${taskId}`, { status });
    load();
  }
  async function removeTask(taskId) {
    if (!confirm("Delete task?")) return;
    await api.delete(`/tasks/${taskId}`);
    load();
  }
  async function addMember(e) {
    e.preventDefault();
    if (!memberEmail.trim()) return;
    try {
      await api.post(`/workspaces/${id}/members`, { email: memberEmail });
      setMemberEmail("");
      load();
    } catch (err) {
      alert(err?.response?.data?.message || "Failed to add member");
    }
  }

  if (!ws) return <div className="page">Loading…</div>;

  return (
    <div className="page">
      <h1>{ws.name}</h1>
      <p className="muted">{ws.description}</p>

      <section className="panel">
        <h2>Members</h2>
        <div className="member-row">
          {ws.members.map((m) => (
            <div key={m._id} className="member-chip">
              <div className="avatar sm">{m.name[0]}</div>{m.name}
            </div>
          ))}
        </div>
        <form className="inline-form" onSubmit={addMember}>
          <input placeholder="Invite by email" value={memberEmail} onChange={(e) => setMemberEmail(e.target.value)} />
          <button className="btn">Add member</button>
        </form>
      </section>

      <section className="panel">
        <h2>New task</h2>
        <form className="inline-form" onSubmit={createTask}>
          <input placeholder="Title" value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} />
          <input placeholder="Description" value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} />
          <select value={form.priority} onChange={(e) => setForm({ ...form, priority: e.target.value })}>
            <option value="low">Low</option><option value="medium">Medium</option><option value="high">High</option>
          </select>
          <input type="date" value={form.deadline} onChange={(e) => setForm({ ...form, deadline: e.target.value })} />
          <button className="btn btn-primary">Add</button>
        </form>
      </section>

      <section className="kanban">
        {COLUMNS.map((col) => (
          <div key={col.key} className="kanban-col">
            <h3>{col.label}</h3>
            {tasks.filter((t) => t.status === col.key).map((t) => (
              <div key={t._id} className={`task-card pri-${t.priority}`}>
                <div className="title">{t.title}</div>
                {t.description && <div className="muted small">{t.description}</div>}
                <div className="meta">
                  <span className={`pill pri-${t.priority}`}>{t.priority}</span>
                  {t.deadline && <span className="muted small">{new Date(t.deadline).toLocaleDateString()}</span>}
                </div>
                <div className="actions">
                  <select value={t.status} onChange={(e) => updateStatus(t._id, e.target.value)}>
                    {COLUMNS.map((c) => <option key={c.key} value={c.key}>{c.label}</option>)}
                  </select>
                  <button className="btn btn-ghost sm" onClick={() => removeTask(t._id)}>Delete</button>
                </div>
              </div>
            ))}
          </div>
        ))}
      </section>
    </div>
  );
}
