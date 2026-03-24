import React from "react";

export default function Home() {
  return (
    <div>
      <section className="hero">
        <div className="container hero-grid">
          <div>
            <h1>Paid Surveys, Internships and Fresher Jobs</h1>
            <p>Discover the best early-career opportunities across IT, non‑IT, government, and internships. Build your profile and get matched instantly.</p>
            <div style={{marginTop:16, display:'flex', gap:12}}>
              <a className="btn btn-primary" href="/login?next=/jobs">Browse Jobs</a>
              <a className="btn btn-ghost" href="/login">Login</a>
            </div>
          </div>
          <div className="hero-art" />
        </div>
      </section>

      <section className="section container">
        <h3>Best featured opportunities</h3>
        <div className="cards" style={{marginTop:12}}>
          <div className="card"><h4>🎯 Activity Points</h4><div>Earn points for daily activities and unlock rewards!</div></div>
          <div className="card"><h4>🏆 Weekly Leaderboard</h4><div>Compete with other job seekers and climb the rankings.</div></div>
          <div className="card"><h4>💼 Job Applications</h4><div>Apply for jobs and earn points for each application.</div></div>
          <div className="card"><h4>📚 Skill Tests</h4><div>Take tests, improve skills, and earn bonus points.</div></div>
        </div>
      </section>

      <section className="section container">
        <h3>🎮 Gamified Job Hunting</h3>
        <div className="feature-highlights">
          <div className="feature-card">
            <div className="feature-icon">🎯</div>
            <h4>Level Up System</h4>
            <p>Bronze → Silver → Gold → Platinum levels with exclusive benefits</p>
            <a href="/login?next=/points" className="btn btn-primary">View Points</a>
          </div>
          <div className="feature-card">
            <div className="feature-icon">🏆</div>
            <h4>Weekly Competition</h4>
            <p>Compete with peers and earn bonus points for top rankings</p>
            <a href="/login?next=/leaderboard" className="btn btn-primary">View Leaderboard</a>
          </div>
          <div className="feature-card">
            <div className="feature-icon">🎁</div>
            <h4>Redeem Rewards</h4>
            <p>Use your points to unlock profile boosts and mentorship sessions</p>
            <a href="/login?next=/points" className="btn btn-primary">Redeem Points</a>
          </div>
        </div>
      </section>
    </div>
  );
}

