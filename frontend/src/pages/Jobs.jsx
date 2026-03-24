import React, { useEffect, useMemo, useState } from "react";
import { useLocation } from "react-router-dom";
import axios from "axios";

const API_BASE = import.meta.env.VITE_API_BASE || "http://localhost:5000";

export default function Jobs() {
  const [jobs, setJobs] = useState([]);
  const [query, setQuery] = useState("");
  const [location, setLocation] = useState("");
  const [category, setCategory] = useState("");
  const [loading, setLoading] = useState(false);
  const [categories, setCategories] = useState([]);
  const [locations, setLocations] = useState([]);
  const [showApplyModal, setShowApplyModal] = useState(false);
  const [selectedJob, setSelectedJob] = useState(null);
  const [applicationForm, setApplicationForm] = useState({
    applicantName: "",
    applicantEmail: "",
    applicantResume: ""
  });
  const [submitting, setSubmitting] = useState(false);
  const [applyError, setApplyError] = useState("");
  const [applySuccess, setApplySuccess] = useState(false);
  const search = useLocation().search;
  const qParam = useMemo(() => new URLSearchParams(search).get("q") || "", [search]);
  const categoryParam = useMemo(() => new URLSearchParams(search).get("category") || "", [search]);
  const locationParam = useMemo(() => new URLSearchParams(search).get("location") || "", [search]);
  const qualificationParam = useMemo(() => new URLSearchParams(search).get("qualification") || "", [search]);

  // Fetch categories and locations on mount
  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const res = await axios.get(`${API_BASE}/api/jobs/categories`);
        setCategories(res.data.categories || []);
      } catch (err) {
        console.error("Error fetching categories:", err);
      }
    };

    const fetchLocations = async () => {
      try {
        const res = await axios.get(`${API_BASE}/api/jobs/locations`);
        setLocations(res.data.locations || []);
      } catch (err) {
        console.error("Error fetching locations:", err);
      }
    };

    fetchCategories();
    fetchLocations();
  }, []);

  // Fetch jobs based on filters
  useEffect(() => {
    const fetchJobs = async () => {
      setLoading(true);
      try {
        const params = {};
        if (query) params.keyword = query;
        if (location) params.location = location;
        if (category) params.category = category;

        const res = await axios.get(`${API_BASE}/api/jobs`, { params });
        setJobs(res.data.jobs || []);
      } catch (err) {
        console.error("Error fetching jobs:", err);
        setJobs([]);
      } finally {
        setLoading(false);
      }
    };

    fetchJobs();
  }, [query, location, category]);

  useEffect(() => { 
    if (qParam) setQuery(qParam); 
    if (categoryParam) setCategory(categoryParam);
    if (locationParam) setLocation(locationParam);
  }, [qParam, categoryParam, locationParam]);

  const filtered = jobs;

  const handleApply = (job) => {
    setSelectedJob(job);
    setShowApplyModal(true);
    setApplyError("");
    setApplySuccess(false);
    setApplicationForm({
      applicantName: "",
      applicantEmail: "",
      applicantResume: ""
    });
  };

  const handleViewApply = (job) => {
    alert(`Viewing details for ${job.title} at ${job.company}\n\nSalary: ${job.salary}\nType: ${job.type}\nEligibility: ${job.eligibility}\n\nClick OK to apply!`);
    handleApply(job);
  };

  const handleSubmitApplication = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setApplyError("");
    setApplySuccess(false);

    try {
      await axios.post(`${API_BASE}/api/applications`, {
        jobId: selectedJob._id,
        applicantName: applicationForm.applicantName,
        applicantEmail: applicationForm.applicantEmail,
        applicantResume: applicationForm.applicantResume
      });
      
      setApplySuccess(true);
      setTimeout(() => {
        setShowApplyModal(false);
        setSelectedJob(null);
        setApplySuccess(false);
      }, 1500);
    } catch (err) {
      console.error("Error submitting application:", err);
      setApplyError(err.response?.data?.message || "Failed to submit application. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="jobs-page">
      <section className="hero jobs-hero">
        <h1>Find your next role <span role="img" aria-label="sparkles">✨</span></h1>
        <p>Explore internships, walk-ins, and premium jobs curated for you.</p>
      </section>
      <div className="job-filters">
        <input placeholder="🔎 Search Jobs Here" value={query} onChange={e => setQuery(e.target.value)} />
        <select value={location} onChange={e => setLocation(e.target.value)}>
          <option value="">📍 All Locations</option>
          {locations.map(loc => (
            <option key={loc} value={loc}>{loc}</option>
          ))}
        </select>
        <select value={category} onChange={e => setCategory(e.target.value)}>
          <option value="">🏷️ All Categories</option>
          {categories.map(cat => (
            <option key={cat} value={cat}>{cat}</option>
          ))}
        </select>
      </div>
      <div className="job-list">
        {loading ? (
          <div style={{ textAlign: "center", padding: "2rem", fontSize: "1.2rem" }}>
            Searching...
          </div>
        ) : filtered.length === 0 ? (
          <div style={{ textAlign: "center", padding: "2rem", fontSize: "1.2rem", color: "#666" }}>
            No jobs found
          </div>
        ) : (
          filtered.map(j => (
            <div key={j._id || j.id} className="job-card">
              <div className="job-card-head">
                <div>
                  <div className="job-title">{j.premium ? '🌟 ' : ''}{j.title}</div>
                  <div className="muted">🏢 {j.company} • 📍 {j.location}</div>
                </div>
                {j.premium && <span className="badge-premium">Premium</span>}
              </div>
              <div className="job-meta">💰 {j.salary} • ⏰ {j.type} • 🎓 {j.eligibility}</div>
              <div className="actions-row">
                <button className="btn btn-primary" onClick={() => handleApply(j)}>Apply</button>
                <button className="btn btn-outline-purple" onClick={() => handleViewApply(j)}>View & Apply</button>
              </div>
            </div>
          ))
        )}
      </div>

      <section className="job-gallery">
        {[1,2,3,4,5,6,7,8].map(i => (
          <img key={i} src={`https://picsum.photos/seed/job${i}/320/180`} alt={`highlight-${i}`} />
        ))}
      </section>

      {/* Apply Modal */}
      {showApplyModal && selectedJob && (
        <div className="modal-overlay" onClick={() => setShowApplyModal(false)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <h2>Apply for {selectedJob.title}</h2>
            <p style={{ color: "#666", marginBottom: "20px" }}>
              Apply to {selectedJob.company} in {selectedJob.location}
            </p>

            {applySuccess && (
              <div style={{ 
                background: "#d1fae5", 
                border: "1px solid #86efac", 
                borderRadius: "8px", 
                padding: "12px", 
                marginBottom: "16px",
                color: "#065f46"
              }}>
                ✅ Application submitted successfully! We'll contact you soon.
              </div>
            )}

            {applyError && (
              <div style={{ 
                background: "#fee2e2", 
                border: "1px solid #fca5a5", 
                borderRadius: "8px", 
                padding: "12px", 
                marginBottom: "16px",
                color: "#991b1b"
              }}>
                ❌ {applyError}
              </div>
            )}

            <form onSubmit={handleSubmitApplication}>
              <input
                type="text"
                placeholder="Your Name *"
                value={applicationForm.applicantName}
                onChange={(e) => setApplicationForm({ ...applicationForm, applicantName: e.target.value })}
                required
                disabled={submitting || applySuccess}
              />
              <input
                type="email"
                placeholder="Your Email *"
                value={applicationForm.applicantEmail}
                onChange={(e) => setApplicationForm({ ...applicationForm, applicantEmail: e.target.value })}
                required
                disabled={submitting || applySuccess}
              />
              <input
                type="text"
                placeholder="Resume URL (Optional)"
                value={applicationForm.applicantResume}
                onChange={(e) => setApplicationForm({ ...applicationForm, applicantResume: e.target.value })}
                disabled={submitting || applySuccess}
              />
              <div style={{ display: "flex", gap: "12px", marginTop: "12px" }}>
                <button 
                  type="submit" 
                  className="btn btn-primary"
                  disabled={submitting || applySuccess}
                >
                  {submitting ? "Submitting..." : "Submit Application"}
                </button>
                <button 
                  type="button" 
                  className="btn btn-secondary" 
                  onClick={() => setShowApplyModal(false)}
                  disabled={submitting}
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

