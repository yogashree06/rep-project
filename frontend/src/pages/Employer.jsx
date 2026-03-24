import React, { useEffect, useState } from "react";
import { Link, Routes, Route, useNavigate, useLocation } from "react-router-dom";

const API_BASE = import.meta.env.VITE_API_BASE || "http://localhost:5000";

// Removed Top MNCs flow as requested. Focusing on hero + bottom scrollable sections.

export default function Employer() {
  const [lead, setLead] = useState({ contactName: "", companyName: "", email: "", phone: "", employeesCount: "" });
  const [msg, setMsg] = useState("");

  const submitLead = async (e) => {
    e.preventDefault();
    setMsg("");
    const r = await fetch(`${API_BASE}/api/employers/leads`, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(lead) });
    const d = await r.json();
    if (r.ok) { setMsg("Thanks! We will reach out soon."); setLead({ contactName: "", companyName: "", email: "", phone: "", employeesCount: "" }); }
    else { setMsg(d?.message || "Failed to submit"); }
  };

  return (
    <div>
      <section className="employer-hero">
        <div className="hero-left">
          <h1>Entry level hiring & recruitment solutions for Employers</h1>
          <p><strong>60000+ recruiters</strong> are using JobHunt. Access a <strong>1.5+ crore</strong> fresher database.</p>
          <div className="cta-row">
            <a className="btn btn-primary" href="#lead">Post Job - FREE</a>
            <a className="btn" href="#companies">Access Database</a>
          </div>
        </div>
        <form id="lead" className="lead-card" onSubmit={submitLead}>
          <h3>Post a Job</h3>
          <input placeholder="Contact Person Name" value={lead.contactName} onChange={e => setLead({ ...lead, contactName: e.target.value })} required />
          <input placeholder="Company Name" value={lead.companyName} onChange={e => setLead({ ...lead, companyName: e.target.value })} required />
          <input type="email" placeholder="Official Email ID" value={lead.email} onChange={e => setLead({ ...lead, email: e.target.value })} required />
          <input placeholder="Mobile Number" value={lead.phone} onChange={e => setLead({ ...lead, phone: e.target.value })} required />
          <select value={lead.employeesCount} onChange={e => setLead({ ...lead, employeesCount: e.target.value })}>
            <option value="">No. of employees</option>
            <option>1-10</option>
            <option>11-50</option>
            <option>51-200</option>
            <option>200+</option>
          </select>
          <button className="btn btn-success" type="submit">Post Job Now</button>
          {msg && <p className="hint" style={{textAlign:"center"}}>{msg}</p>}
        </form>
      </section>

      <section className="employer-sections" id="companies">
        <div className="em-sec">
          <div className="em-text">
            <h3>FREE Job Posting</h3>
            <p>Post Job in 30 seconds. Hire freshers & entry-level candidates across India. Instant responses guaranteed!</p>
            <div className="cta-row">
              <a className="btn btn-primary" href="#lead">Post Job Now</a>
              <a className="btn" href="#">Pricing</a>
            </div>
          </div>
          <div className="em-img" aria-hidden="true">🔍💼</div>
        </div>
        <div className="em-sec">
          <div className="em-text">
            <h3>Resume Database Search</h3>
            <p>Access our cost-effective online database packages and reach verified fresher profiles quickly.</p>
            <div className="cta-row">
              <a className="btn btn-primary" href="#">Search Resume</a>
              <a className="btn" href="#">Pricing</a>
            </div>
          </div>
          <div className="em-img" aria-hidden="true">🗂️📈</div>
        </div>
      </section>
    </div>
  );
}

