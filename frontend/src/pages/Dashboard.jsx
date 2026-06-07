import { useEffect, useState } from "react";
import api from "../services/api.js";
import { Link } from "react-router-dom";

export default function Dashboard() {
  const [workspaces, setWorkspaces] = useState([]);
  const [stats, setStats] = useState({ total: 0, todo: 0, inProgress: 0, done: 0 });
  const [upcoming, setUpcoming] = useState([]);

  useEffect(() => {
    (async () => {
      const { data: ws } = await api.get("/workspaces");
      setWorkspaces(ws);
      const all = [];
      for (const w of ws) {
        const { data: t } = await api.get(`/tasks/workspace/${w._id}`);
        all.push(...t.map((x) => ({ ...x, workspaceName: w.name })));
      }
      setStats({
        total: all.length,
        todo: all.filter((t) => t.status === "todo").length,
        inProgress: all.filter((t) => t.status === "in_progress").length,
        done: all.filter((t) => t.status === "done").length,
      });
      setUpcoming(
        all.filter((t) => t.deadline && t.status !== "done")
          .sort((a, b) => new Date(a.deadline) - new Date(b.deadline))
          .slice(0, 5)
      );
    })();
  }, []);

  const completion = stats.total ? Math.round((stats.done / stats.total) * 100) : 0;

  return (
    <div className="page">
      <h1>Dashboard</h1>
      <div className="stat-grid">
        <Stat label="Workspaces" value={workspaces.length} />
        <Stat label="Total tasks" value={stats.total} />
        <Stat label="In progress" value={stats.inProgress} />
        <Stat label="Completion" value={`${completion}%`} />
      </div>

      <section className="panel">
        <h2>Upcoming deadlines</h2>
        {upcoming.length === 0 ? (
          <p className="muted">Nothing due soon. Nice work.</p>
        ) : (
          <ul className="list">
            {upcoming.map((t) => (
              <li key={t._id}>
                <strong>{t.title}</strong>
                <span className="muted"> · {t.workspaceName} · due {new Date(t.deadline).toLocaleDateString()}</span>
              </li>
            ))}
          </ul>
        )}
      </section>

      <section className="panel">
        <h2>Your workspaces</h2>
        <div className="card-grid">
          {workspaces.map((w) => (
            <Link to={`/workspaces/${w._id}`} key={w._id} className="card">
              <h3>{w.name}</h3>
              <p className="muted">{w.description || "No description"}</p>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}

function Stat({ label, value }) {
  return (
    <div className="stat">
      <div className="stat-value">{value}</div>
      <div className="stat-label">{label}</div>
    </div>
  );
}
