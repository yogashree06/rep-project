import React from "react";

export default function ContactUs() {
  return (
    <div className="page-content">
      <section className="hero">
        <h1>Contact Us</h1>
        <p className="subtitle">We're Here to Help</p>
      </section>

      <div className="container" style={{ maxWidth: "900px", margin: "2rem auto", padding: "0 1rem" }}>
        <section style={{ background: "#fff", padding: "2rem", borderRadius: "12px", boxShadow: "0 2px 8px rgba(0,0,0,0.05)", marginBottom: "2rem" }}>
          <h2 style={{ color: "#6d28d9", marginBottom: "1.5rem" }}>Get in Touch</h2>
          <p style={{ lineHeight: "1.8", color: "#4b5563", marginBottom: "2rem" }}>
            Have questions about job opportunities, need help with your profile, or want to learn more about 
            our services? We'd love to hear from you. Reach out through any of the channels below, and our 
            team will get back to you promptly.
          </p>

          <div style={{ display: "grid", gap: "2rem" }}>
            <div style={{ padding: "1.5rem", background: "#f5f3ff", borderRadius: "8px", border: "1px solid #e9d5ff" }}>
              <h3 style={{ color: "#6d28d9", marginBottom: "0.5rem", fontSize: "1.2rem", display: "flex", alignItems: "center", gap: "0.5rem" }}>
                📧 Email
              </h3>
              <p style={{ margin: 0, color: "#4b5563" }}>
                <a href="mailto:support@jobhunt.com" style={{ color: "#6d28d9", fontWeight: "600" }}>
                  support@jobhunt.com
                </a>
                <br />
                <a href="mailto:careers@jobhunt.com" style={{ color: "#6d28d9", fontWeight: "600" }}>
                  careers@jobhunt.com
                </a>
              </p>
            </div>

            <div style={{ padding: "1.5rem", background: "#f5f3ff", borderRadius: "8px", border: "1px solid #e9d5ff" }}>
              <h3 style={{ color: "#6d28d9", marginBottom: "0.5rem", fontSize: "1.2rem", display: "flex", alignItems: "center", gap: "0.5rem" }}>
                📞 Phone
              </h3>
              <p style={{ margin: 0, color: "#4b5563" }}>
                <strong>Customer Support:</strong><br />
                <a href="tel:+919876543210" style={{ color: "#6d28d9", fontWeight: "600" }}>
                  +91 98765 43210
                </a>
                <br /><br />
                <strong>Business Inquiries:</strong><br />
                <a href="tel:+919876543211" style={{ color: "#6d28d9", fontWeight: "600" }}>
                  +91 98765 43211
                </a>
              </p>
            </div>

            <div style={{ padding: "1.5rem", background: "#f5f3ff", borderRadius: "8px", border: "1px solid #e9d5ff" }}>
              <h3 style={{ color: "#6d28d9", marginBottom: "0.5rem", fontSize: "1.2rem", display: "flex", alignItems: "center", gap: "0.5rem" }}>
                📍 Office Address
              </h3>
              <p style={{ margin: 0, color: "#4b5563", lineHeight: "1.8" }}>
                JobHunt Technologies<br />
                123 Tech Park, Innovation Tower<br />
                IT Corridor, Bengaluru - 560001<br />
                Karnataka, India
              </p>
            </div>

            <div style={{ padding: "1.5rem", background: "#f5f3ff", borderRadius: "8px", border: "1px solid #e9d5ff" }}>
              <h3 style={{ color: "#6d28d9", marginBottom: "0.5rem", fontSize: "1.2rem", display: "flex", alignItems: "center", gap: "0.5rem" }}>
                🕐 Office Hours
              </h3>
              <p style={{ margin: 0, color: "#4b5563", lineHeight: "1.8" }}>
                <strong>Monday - Friday:</strong> 9:00 AM - 6:00 PM IST<br />
                <strong>Saturday:</strong> 10:00 AM - 2:00 PM IST<br />
                <strong>Sunday:</strong> Closed
              </p>
            </div>
          </div>
        </section>

        <section style={{ background: "#fff", padding: "2rem", borderRadius: "12px", boxShadow: "0 2px 8px rgba(0,0,0,0.05)", marginBottom: "2rem" }}>
          <h2 style={{ color: "#6d28d9", marginBottom: "1rem" }}>Social Media</h2>
          <p style={{ lineHeight: "1.8", color: "#4b5563", marginBottom: "1.5rem" }}>
            Stay connected with us on social media for the latest job opportunities, career tips, and updates.
          </p>
          <div style={{ display: "flex", gap: "1rem", flexWrap: "wrap" }}>
            <a href="#" style={{ padding: "0.75rem 1.5rem", background: "#6d28d9", color: "#fff", borderRadius: "8px", textDecoration: "none", fontWeight: "600" }}>
              LinkedIn
            </a>
            <a href="#" style={{ padding: "0.75rem 1.5rem", background: "#6d28d9", color: "#fff", borderRadius: "8px", textDecoration: "none", fontWeight: "600" }}>
              Twitter
            </a>
            <a href="#" style={{ padding: "0.75rem 1.5rem", background: "#6d28d9", color: "#fff", borderRadius: "8px", textDecoration: "none", fontWeight: "600" }}>
              Facebook
            </a>
            <a href="#" style={{ padding: "0.75rem 1.5rem", background: "#6d28d9", color: "#fff", borderRadius: "8px", textDecoration: "none", fontWeight: "600" }}>
              Instagram
            </a>
          </div>
        </section>

        <section style={{ background: "#fff", padding: "2rem", borderRadius: "12px", boxShadow: "0 2px 8px rgba(0,0,0,0.05)" }}>
          <h2 style={{ color: "#6d28d9", marginBottom: "1rem" }}>Common Questions</h2>
          <div style={{ display: "grid", gap: "1rem" }}>
            <details style={{ padding: "1rem", background: "#f5f3ff", borderRadius: "8px", border: "1px solid #e9d5ff" }}>
              <summary style={{ fontWeight: "600", color: "#6d28d9", cursor: "pointer" }}>
                How do I create an account on JobHunt?
              </summary>
              <p style={{ marginTop: "0.5rem", color: "#4b5563", lineHeight: "1.8" }}>
                Simply click on "Sign up" in the top right corner, fill in your details, and verify your email. 
                It only takes a few minutes!
              </p>
            </details>
            <details style={{ padding: "1rem", background: "#f5f3ff", borderRadius: "8px", border: "1px solid #e9d5ff" }}>
              <summary style={{ fontWeight: "600", color: "#6d28d9", cursor: "pointer" }}>
                How do I apply for jobs?
              </summary>
              <p style={{ marginTop: "0.5rem", color: "#4b5563", lineHeight: "1.8" }}>
                Browse available jobs, click on a job card to view details, and click "Apply" or "View & Apply" 
                to submit your application.
              </p>
            </details>
            <details style={{ padding: "1rem", background: "#f5f3ff", borderRadius: "8px", border: "1px solid #e9d5ff" }}>
              <summary style={{ fontWeight: "600", color: "#6d28d9", cursor: "pointer" }}>
                What is the Points & Levels system?
              </summary>
              <p style={{ marginTop: "0.5rem", color: "#4b5563", lineHeight: "1.8" }}>
                Earn points by completing your profile, applying for jobs, and logging in daily. Unlock premium 
                features and climb the leaderboards as you level up!
              </p>
            </details>
            <details style={{ padding: "1rem", background: "#f5f3ff", borderRadius: "8px", border: "1px solid #e9d5ff" }}>
              <summary style={{ fontWeight: "600", color: "#6d28d9", cursor: "pointer" }}>
                How can employers post jobs on JobHunt?
              </summary>
              <p style={{ marginTop: "0.5rem", color: "#4b5563", lineHeight: "1.8" }}>
                Visit the "Employer" section or contact our business team at careers@jobhunt.com to learn about 
                our hiring solutions and premium job posting features.
              </p>
            </details>
          </div>
        </section>
      </div>
    </div>
  );
}

