import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../services/api.js";

export default function Workspaces() {
  const [items, setItems] = useState([]);
  const [form, setForm] = useState({ name: "", description: "" });

  async function load() {
    const { data } = await api.get("/workspaces");
    setItems(data);
  }
  useEffect(() => { load(); }, []);

  async function create(e) {
    e.preventDefault();
    if (!form.name.trim()) return;
    await api.post("/workspaces", form);
    setForm({ name: "", description: "" });
    load();
  }

  async function remove(id) {
    if (!confirm("Delete workspace and all its tasks?")) return;
    await api.delete(`/workspaces/${id}`);
    load();
  }

  return (
    <div className="page">
      <h1>Workspaces</h1>
      <form className="inline-form" onSubmit={create}>
        <input placeholder="Workspace name" value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })} />
        <input placeholder="Description (optional)" value={form.description}
          onChange={(e) => setForm({ ...form, description: e.target.value })} />
        <button className="btn btn-primary">Create</button>
      </form>

      <div className="card-grid">
        {items.map((w) => (
          <div key={w._id} className="card">
            <Link to={`/workspaces/${w._id}`}><h3>{w.name}</h3></Link>
            <p className="muted">{w.description || "No description"}</p>
            <button className="btn btn-ghost" onClick={() => remove(w._id)}>Delete</button>
          </div>
        ))}
        {items.length === 0 && <p className="muted">No workspaces yet — create one above.</p>}
      </div>
    </div>
  );
}
