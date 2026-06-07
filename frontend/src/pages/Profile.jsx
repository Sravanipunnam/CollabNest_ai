import { useState } from "react";
import api from "../services/api.js";
import { useAuth } from "../context/AuthContext.jsx";

export default function Profile() {
  const { user, setUser } = useAuth();
  const [form, setForm] = useState({ name: user?.name || "", bio: user?.bio || "", password: "" });
  const [msg, setMsg] = useState("");

  async function save(e) {
    e.preventDefault();
    setMsg("");
    const payload = { name: form.name, bio: form.bio };
    if (form.password) payload.password = form.password;
    const { data } = await api.put("/users/profile", payload);
    setUser({ ...user, ...data });
    setForm({ ...form, password: "" });
    setMsg("Saved!");
  }

  return (
    <div className="page">
      <h1>Profile</h1>
      <form className="auth-card" onSubmit={save}>
        <label>Name<input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} /></label>
        <label>Email<input value={user?.email || ""} disabled /></label>
        <label>Bio<textarea rows={3} value={form.bio} onChange={(e) => setForm({ ...form, bio: e.target.value })} /></label>
        <label>New password<input type="password" placeholder="Leave blank to keep current"
          value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} /></label>
        {msg && <div className="success">{msg}</div>}
        <button className="btn btn-primary">Save changes</button>
      </form>
    </div>
  );
}
