"use client";

import Link from "next/link";
import { useEffect, useMemo, useSyncExternalStore } from "react";
import { useRouter } from "next/navigation";
import { parseSession, signOut } from "../lib/demo-auth";

const projects = [
  { name: "Website refresh", team: "Design · 4 members", progress: 72, color: "lavender" },
  { name: "Q4 launch plan", team: "Marketing · 6 members", progress: 48, color: "peach" },
  { name: "Customer insights", team: "Research · 3 members", progress: 86, color: "mint" },
];

export default function DashboardPage() {
  const router = useRouter();
  const sessionSnapshot = useSyncExternalStore(
    (onStoreChange) => {
      window.addEventListener("storage", onStoreChange);
      window.addEventListener("northstar-session-change", onStoreChange);
      return () => {
        window.removeEventListener("storage", onStoreChange);
        window.removeEventListener("northstar-session-change", onStoreChange);
      };
    },
    () => window.localStorage.getItem("northstar-demo-session"),
    () => null,
  );
  const { session, sessionError } = useMemo(() => {
    try {
      return { session: parseSession(sessionSnapshot), sessionError: "" };
    } catch (error) {
      return {
        session: null,
        sessionError:
          error instanceof Error ? error.message : "Unable to load your session.",
      };
    }
  }, [sessionSnapshot]);

  useEffect(() => {
    if (!session && !sessionError) {
      router.replace("/login");
    }
  }, [router, session, sessionError]);

  function handleSignOut() {
    signOut();
  }

  if (sessionError) {
    return (
      <main className="dashboard-loading">
        <p role="alert">{sessionError}</p>
        <Link href="/login">Return to sign in</Link>
      </main>
    );
  }

  if (!session) {
    return <main className="dashboard-loading" aria-label="Loading workspace">Loading workspace…</main>;
  }

  const firstName = session.name.split(" ")[0];
  const initials = session.name
    .split(" ")
    .map((part) => part[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  return (
    <main className="dashboard-shell">
      <aside className="sidebar">
        <Link className="brand" href="/dashboard">
          <span className="brand-mark" aria-hidden="true">N</span>
          <span>northstar</span>
        </Link>
        <div className="workspace-switcher">
          <span className="workspace-icon">S</span>
          <span className="workspace-name"><strong>Studio North</strong><small>Free workspace</small></span>
          <span className="chevron" aria-hidden="true">⌄</span>
        </div>
        <p className="nav-label">WORKSPACE</p>
        <nav className="side-nav" aria-label="Main navigation">
          <Link className="nav-item active" href="/dashboard"><span aria-hidden="true">▦</span> Overview</Link>
          <a className="nav-item" href="#projects"><span aria-hidden="true">◫</span> Projects</a>
          <a className="nav-item" href="#inbox"><span aria-hidden="true">◷</span> My tasks <span className="nav-count">4</span></a>
          <a className="nav-item" href="#calendar"><span aria-hidden="true">▦</span> Calendar</a>
        </nav>
        <div className="sidebar-bottom">
          <div className="upgrade-card">
            <span className="upgrade-spark" aria-hidden="true">✳</span>
            <strong>Make more room</strong>
            <p>Upgrade your workspace to unlock more possibilities.</p>
            <a href="#plans">Explore plans <span aria-hidden="true">→</span></a>
          </div>
          <div className="profile-row">
            <span className="profile-avatar">{initials}</span>
            <span className="profile-details"><strong>{session.name}</strong><small>{session.email}</small></span>
            <button className="sign-out-button" onClick={handleSignOut} type="button" aria-label="Sign out">↗</button>
          </div>
        </div>
      </aside>

      <section className="dashboard-main">
        <header className="dashboard-header">
          <div className="breadcrumbs"><span>Workspace</span><span aria-hidden="true">/</span><strong>Overview</strong></div>
          <div className="header-actions">
            <button className="icon-button" aria-label="Search" type="button">⌕</button>
            <button className="icon-button notification-button" aria-label="Notifications" type="button">♧<span /></button>
            <span className="header-avatar">{initials}</span>
          </div>
        </header>

        <div className="dashboard-content">
          <div className="welcome-row">
            <div>
              <p className="eyebrow accent-eyebrow">THURSDAY, OCTOBER 24, 2024</p>
              <h1>Good morning, {firstName}<span className="wave" aria-hidden="true">✳</span></h1>
              <p className="dashboard-subtitle">Here’s what’s happening across your workspace today.</p>
            </div>
            <button className="button button-primary new-task-button" type="button">
              <span aria-hidden="true">＋</span> New task
            </button>
          </div>

          <section className="metric-grid" aria-label="Workspace summary">
            <article className="metric-card">
              <div className="metric-top"><span>Tasks completed</span><span className="metric-icon violet-icon">✓</span></div>
              <div className="metric-value">24 <span className="metric-change">+12%</span></div>
              <p>Compared to last week</p>
              <div className="mini-bars" aria-hidden="true"><i /><i /><i /><i /><i /><i /><i /><i /><i /><i /><i /><i /></div>
            </article>
            <article className="metric-card">
              <div className="metric-top"><span>Active projects</span><span className="metric-icon peach-icon">◫</span></div>
              <div className="metric-value">08 <span className="metric-context">in progress</span></div>
              <p>Across 3 teams</p>
              <div className="avatar-stack metric-avatars" aria-label="Three team members">
                <span>AM</span><span>JK</span><span>SL</span><span>+5</span>
              </div>
            </article>
            <article className="metric-card">
              <div className="metric-top"><span>Team productivity</span><span className="metric-icon mint-icon">↗</span></div>
              <div className="metric-value">87<span className="percent">%</span> <span className="metric-change">+5.4%</span></div>
              <p>You’re doing great this month</p>
              <div className="productivity-track"><span /></div>
            </article>
          </section>

          <section className="dashboard-lower" id="projects">
            <div className="projects-panel">
              <div className="section-heading">
                <div><h2>Recent projects</h2><p>Keep an eye on your team’s progress.</p></div>
                <a href="#all-projects">View all <span aria-hidden="true">→</span></a>
              </div>
              <div className="project-list">
                {projects.map((project) => (
                  <article className="project-row" key={project.name}>
                    <span className={`project-icon ${project.color}`} aria-hidden="true">{project.name === "Website refresh" ? "✳" : project.name === "Q4 launch plan" ? "↗" : "◎"}</span>
                    <div className="project-info"><strong>{project.name}</strong><span>{project.team}</span></div>
                    <div className="project-progress">
                      <div className="progress-track"><span style={{ width: `${project.progress}%` }} /></div>
                      <small>{project.progress}%</small>
                    </div>
                    <button className="more-button" type="button" aria-label={`More options for ${project.name}`}>···</button>
                  </article>
                ))}
              </div>
            </div>
            <aside className="activity-panel" id="inbox">
              <div className="section-heading"><div><h2>Today’s focus</h2><p>A little progress goes a long way.</p></div></div>
              <div className="focus-card">
                <div className="focus-top"><span className="focus-tag">UP NEXT</span><span className="focus-time">10:30 AM</span></div>
                <h3>Review homepage concepts</h3>
                <p>Website refresh · Design team</p>
                <div className="focus-footer"><span className="tiny-avatar">AM</span><span>Alex Morgan</span><span className="focus-duration">30 min</span></div>
              </div>
              <a className="focus-link" href="#my-tasks">See all tasks <span aria-hidden="true">→</span></a>
              <div className="quote-card">
                <span aria-hidden="true">“</span>
                <p>Great things are done by a series of small things brought together.</p>
                <small>— Vincent van Gogh</small>
              </div>
            </aside>
          </section>
          <footer className="dashboard-footer"><span>Made for meaningful work.</span><span>Northstar Workspace <span aria-hidden="true">✳</span></span></footer>
        </div>
      </section>
    </main>
  );
}
