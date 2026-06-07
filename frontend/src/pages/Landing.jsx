import { Link } from "react-router-dom";

export default function Landing() {
  return (
    <div className="landing">
      <header className="nav">
        <div className="brand">CollabNest <span>AI</span></div>
        <div className="nav-links">
          <Link to="/login">Log in</Link>
          <Link to="/signup" className="btn btn-primary">Get started</Link>
        </div>
      </header>

      <section className="hero">
        <h1>Collaborate smarter with <span className="grad">AI-powered</span> productivity</h1>
        <p>CollabNest AI helps teams, students, and startups manage workspaces, tasks, and ideas — supercharged by Gemini.</p>
        <div className="cta-row">
          <Link to="/signup" className="btn btn-primary btn-lg">Start free</Link>
          <Link to="/login" className="btn btn-outline btn-lg">I have an account</Link>
        </div>
      </section>

      <section className="features">
        {[
          ["Workspaces", "Create projects, invite members, and stay organized."],
          ["Task Boards", "Priority, deadlines, status, and assignments — Kanban-style."],
          ["AI Assistant", "Break down projects and get instant productivity advice."],
          ["Analytics", "Track completion rates and upcoming deadlines."],
        ].map(([t, d]) => (
          <div key={t} className="feature-card">
            <h3>{t}</h3>
            <p>{d}</p>
          </div>
        ))}
      </section>

      <footer className="footer">© {new Date().getFullYear()} CollabNest AI</footer>
    </div>
  );
}
