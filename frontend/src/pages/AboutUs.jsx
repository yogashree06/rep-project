import React from "react";

export default function AboutUs() {
  return (
    <div className="page-content">
      <section className="hero">
        <h1>About JobHunt</h1>
        <p className="subtitle">Your Gateway to Career Success</p>
      </section>

      <div className="container" style={{ maxWidth: "900px", margin: "2rem auto", padding: "0 1rem" }}>
        <section style={{ background: "#fff", padding: "2rem", borderRadius: "12px", boxShadow: "0 2px 8px rgba(0,0,0,0.05)", marginBottom: "2rem" }}>
          <h2 style={{ color: "#6d28d9", marginBottom: "1rem" }}>Who We Are</h2>
          <p style={{ lineHeight: "1.8", color: "#4b5563" }}>
            JobHunt is a premier job portal designed to connect talented job seekers with opportunities 
            that match their skills, interests, and career aspirations. We specialize in helping freshers, 
            graduates, and experienced professionals find their next role in industries ranging from IT and 
            technology to design, data science, and beyond.
          </p>
        </section>

        <section style={{ background: "#fff", padding: "2rem", borderRadius: "12px", boxShadow: "0 2px 8px rgba(0,0,0,0.05)", marginBottom: "2rem" }}>
          <h2 style={{ color: "#6d28d9", marginBottom: "1rem" }}>Our Mission</h2>
          <p style={{ lineHeight: "1.8", color: "#4b5563", marginBottom: "1rem" }}>
            Our mission is to democratize access to quality job opportunities and empower job seekers 
            with the tools and resources they need to succeed. We believe that everyone deserves a 
            fulfilling career, and we're committed to making the job search process simpler, faster, 
            and more effective.
          </p>
          <ul style={{ lineHeight: "2", color: "#4b5563", listStyle: "none", padding: 0 }}>
            <li style={{ marginBottom: "0.5rem" }}>✓ Connect job seekers with top employers</li>
            <li style={{ marginBottom: "0.5rem" }}>✓ Provide personalized job recommendations</li>
            <li style={{ marginBottom: "0.5rem" }}>✓ Offer resources for career development</li>
            <li style={{ marginBottom: "0.5rem" }}>✓ Support both freshers and experienced professionals</li>
          </ul>
        </section>

        <section style={{ background: "#fff", padding: "2rem", borderRadius: "12px", boxShadow: "0 2px 8px rgba(0,0,0,0.05)", marginBottom: "2rem" }}>
          <h2 style={{ color: "#6d28d9", marginBottom: "1rem" }}>What We Offer</h2>
          <div style={{ display: "grid", gap: "1.5rem" }}>
            <div style={{ padding: "1.5rem", background: "#f5f3ff", borderRadius: "8px" }}>
              <h3 style={{ color: "#6d28d9", marginBottom: "0.5rem", fontSize: "1.2rem" }}>🔍 Smart Job Search</h3>
              <p style={{ lineHeight: "1.8", color: "#4b5563", margin: 0 }}>
                Advanced filtering by category, location, salary, and job type to find exactly what you're looking for.
              </p>
            </div>
            <div style={{ padding: "1.5rem", background: "#f5f3ff", borderRadius: "8px" }}>
              <h3 style={{ color: "#6d28d9", marginBottom: "0.5rem", fontSize: "1.2rem" }}>📈 Career Development</h3>
              <p style={{ lineHeight: "1.8", color: "#4b5563", margin: 0 }}>
                Points system and leaderboards to track your job search progress and unlock premium features.
              </p>
            </div>
            <div style={{ padding: "1.5rem", background: "#f5f3ff", borderRadius: "8px" }}>
              <h3 style={{ color: "#6d28d9", marginBottom: "0.5rem", fontSize: "1.2rem" }}>🎯 Targeted Opportunities</h3>
              <p style={{ lineHeight: "1.8", color: "#4b5563", margin: 0 }}>
                Access to internships, walk-in jobs, full-time positions, and premium opportunities.
              </p>
            </div>
            <div style={{ padding: "1.5rem", background: "#f5f3ff", borderRadius: "8px" }}>
              <h3 style={{ color: "#6d28d9", marginBottom: "0.5rem", fontSize: "1.2rem" }}>🏢 Employer Solutions</h3>
              <p style={{ lineHeight: "1.8", color: "#4b5563", margin: 0 }}>
                Premium hiring solutions for companies looking to find and onboard top talent.
              </p>
            </div>
          </div>
        </section>

        <section style={{ background: "#fff", padding: "2rem", borderRadius: "12px", boxShadow: "0 2px 8px rgba(0,0,0,0.05)" }}>
          <h2 style={{ color: "#6d28d9", marginBottom: "1rem" }}>Our Commitment</h2>
          <p style={{ lineHeight: "1.8", color: "#4b5563" }}>
            At JobHunt, we're not just a job portal—we're your career partner. We're dedicated to providing 
            a seamless experience from profile creation to job application, and we're constantly innovating 
            to bring you the best opportunities and tools for career growth. Your success is our success, 
            and we're here to help you achieve your professional goals.
          </p>
        </section>
      </div>
    </div>
  );
}

