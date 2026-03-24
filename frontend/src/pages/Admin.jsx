import React, { useEffect, useState } from "react";
import axios from "axios";

const API_BASE = import.meta.env.VITE_API_BASE || "http://localhost:5000";

export default function Admin() {
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [showModal, setShowModal] = useState(false);
  const [showApplicantsModal, setShowApplicantsModal] = useState(false);
  const [selectedJob, setSelectedJob] = useState(null);
  const [applicants, setApplicants] = useState([]);
  const [loadingApplicants, setLoadingApplicants] = useState(false);
  
  // Form state for add/edit job
  const [formData, setFormData] = useState({
    title: "",
    company: "",
    location: "",
    category: "",
    description: "",
    type: "",
    salary: "",
    eligibility: "",
    premium: false
  });

  // Fetch all jobs
  useEffect(() => {
    fetchJobs();
  }, []);

  const fetchJobs = async () => {
    setLoading(true);
    setError("");
    try {
      const res = await axios.get(`${API_BASE}/api/jobs`);
      setJobs(res.data.jobs || []);
    } catch (err) {
      console.error("Error fetching jobs:", err);
      setError("Failed to fetch jobs");
    } finally {
      setLoading(false);
    }
  };

  const getAuthToken = () => {
    return localStorage.getItem("auth_token");
  };

  // Submit job (add or edit)
  const handleSubmit = async (e) => {
    e.preventDefault();
    
    const token = getAuthToken();
    if (!token) {
      setError("You must be logged in to perform this action");
      return;
    }

    try {
      if (selectedJob) {
        // Edit existing job
        await axios.put(
          `${API_BASE}/api/jobs/${selectedJob._id}`,
          formData,
          { headers: { Authorization: `Bearer ${token}` } }
        );
      } else {
        // Create new job
        await axios.post(
          `${API_BASE}/api/jobs`,
          formData,
          { headers: { Authorization: `Bearer ${token}` } }
        );
      }
      
      setShowModal(false);
      resetForm();
      fetchJobs();
    } catch (err) {
      console.error("Error saving job:", err);
      setError(err.response?.data?.message || "Failed to save job");
    }
  };

  // Delete job
  const handleDelete = async (jobId) => {
    if (!confirm("Are you sure you want to delete this job?")) return;

    const token = getAuthToken();
    if (!token) {
      setError("You must be logged in to perform this action");
      return;
    }

    try {
      await axios.delete(`${API_BASE}/api/jobs/${jobId}`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      fetchJobs();
    } catch (err) {
      console.error("Error deleting job:", err);
      setError(err.response?.data?.message || "Failed to delete job");
    }
  };

  // View applicants for a job
  const handleViewApplicants = async (job) => {
    setSelectedJob(job);
    setShowApplicantsModal(true);
    setLoadingApplicants(true);
    setApplicants([]);

    const token = getAuthToken();
    try {
      const res = await axios.get(`${API_BASE}/api/applications/${job._id}`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      setApplicants(res.data.applications || []);
    } catch (err) {
      console.error("Error fetching applicants:", err);
      setError(err.response?.data?.message || "Failed to fetch applicants");
    } finally {
      setLoadingApplicants(false);
    }
  };

  // Open add/edit modal
  const openModal = (job = null) => {
    if (job) {
      setSelectedJob(job);
      setFormData({
        title: job.title || "",
        company: job.company || "",
        location: job.location || "",
        category: job.category || "",
        description: job.description || "",
        type: job.type || "",
        salary: job.salary || "",
        eligibility: job.eligibility || "",
        premium: job.premium || false
      });
    }
    setShowModal(true);
  };

  const resetForm = () => {
    setSelectedJob(null);
    setFormData({
      title: "",
      company: "",
      location: "",
      category: "",
      description: "",
      type: "",
      salary: "",
      eligibility: "",
      premium: false
    });
  };

  return (
    <div className="admin-page" style={{ padding: "2rem" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "2rem" }}>
        <h1>Admin Dashboard</h1>
        <button className="btn btn-primary" onClick={() => openModal()}>
          ➕ Add New Job
        </button>
      </div>

      {error && (
        <div style={{ background: "#fee", padding: "12px", borderRadius: "8px", marginBottom: "1rem", color: "#c00" }}>
          {error}
        </div>
      )}

      {loading ? (
        <div style={{ textAlign: "center", padding: "2rem" }}>Loading jobs...</div>
      ) : (
        <div className="job-list">
          {jobs.map((job) => (
            <div key={job._id} className="job-card">
              <div className="job-card-head">
                <div>
                  <div className="job-title">{job.premium ? '🌟 ' : ''}{job.title}</div>
                  <div className="muted">🏢 {job.company} • 📍 {job.location}</div>
                </div>
                {job.premium && <span className="badge-premium">Premium</span>}
              </div>
              <div className="job-meta">
                💰 {job.salary} • ⏰ {job.type} • 🎓 {job.eligibility}
              </div>
              <div className="job-meta">📁 {job.category}</div>
              <div className="actions-row" style={{ marginTop: "12px" }}>
                <button className="btn btn-secondary" onClick={() => openModal(job)}>
                  ✏️ Edit
                </button>
                <button className="btn btn-info" onClick={() => handleViewApplicants(job)}>
                  👥 View Applicants
                </button>
                <button className="btn btn-danger" onClick={() => handleDelete(job._id)}>
                  🗑️ Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Add/Edit Job Modal */}
      {showModal && (
        <div className="modal-overlay" onClick={() => setShowModal(false)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <h2>{selectedJob ? "Edit Job" : "Add New Job"}</h2>
            <form onSubmit={handleSubmit}>
              <input
                type="text"
                placeholder="Job Title *"
                value={formData.title}
                onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                required
              />
              <input
                type="text"
                placeholder="Company *"
                value={formData.company}
                onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                required
              />
              <input
                type="text"
                placeholder="Location *"
                value={formData.location}
                onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                required
              />
              <input
                type="text"
                placeholder="Category *"
                value={formData.category}
                onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                required
              />
              <textarea
                placeholder="Job Description *"
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                rows="4"
                required
              />
              <input
                type="text"
                placeholder="Job Type (e.g., Full-time, Internship) *"
                value={formData.type}
                onChange={(e) => setFormData({ ...formData, type: e.target.value })}
                required
              />
              <input
                type="text"
                placeholder="Salary *"
                value={formData.salary}
                onChange={(e) => setFormData({ ...formData, salary: e.target.value })}
                required
              />
              <input
                type="text"
                placeholder="Eligibility *"
                value={formData.eligibility}
                onChange={(e) => setFormData({ ...formData, eligibility: e.target.value })}
                required
              />
              <label style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                <input
                  type="checkbox"
                  checked={formData.premium}
                  onChange={(e) => setFormData({ ...formData, premium: e.target.checked })}
                />
                Premium Job
              </label>
              <div style={{ display: "flex", gap: "12px", marginTop: "12px" }}>
                <button type="submit" className="btn btn-primary">
                  {selectedJob ? "Update Job" : "Create Job"}
                </button>
                <button type="button" className="btn btn-secondary" onClick={() => setShowModal(false)}>
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* View Applicants Modal */}
      {showApplicantsModal && selectedJob && (
        <div className="modal-overlay" onClick={() => setShowApplicantsModal(false)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <h2>Applicants for "{selectedJob.title}"</h2>
            
            {loadingApplicants ? (
              <div style={{ textAlign: "center", padding: "2rem" }}>Loading applicants...</div>
            ) : applicants.length === 0 ? (
              <div style={{ textAlign: "center", padding: "2rem", color: "#666" }}>
                No applicants yet.
              </div>
            ) : (
              <div className="applicants-list" style={{ maxHeight: "400px", overflowY: "auto" }}>
                {applicants.map((app) => (
                  <div key={app._id} style={{ 
                    border: "1px solid #ddd", 
                    borderRadius: "8px", 
                    padding: "12px", 
                    marginBottom: "12px",
                    background: "#f9f9f9"
                  }}>
                    <div style={{ fontWeight: "bold", marginBottom: "8px" }}>
                      {app.applicantName}
                    </div>
                    <div style={{ color: "#666", fontSize: "0.9rem", marginBottom: "4px" }}>
                      📧 {app.applicantEmail}
                    </div>
                    {app.applicantResume && (
                      <div style={{ color: "#666", fontSize: "0.9rem", marginBottom: "4px" }}>
                        📄 Resume: <a href={app.applicantResume} target="_blank" rel="noopener noreferrer">
                          View
                        </a>
                      </div>
                    )}
                    <div style={{ color: "#999", fontSize: "0.85rem" }}>
                      Applied: {new Date(app.appliedDate).toLocaleDateString()}
                    </div>
                  </div>
                ))}
              </div>
            )}
            
            <div style={{ marginTop: "20px" }}>
              <button className="btn btn-secondary" onClick={() => setShowApplicantsModal(false)}>
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

