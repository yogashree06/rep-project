import React, { useEffect, useState } from "react";

const API_BASE = import.meta.env.VITE_API_BASE || "http://localhost:5000";

export default function Applications() {
  const userId = "1";
  const [apps, setApps] = useState([]);

  useEffect(() => {
    fetch(`${API_BASE}/api/applications/user/${userId}`)
      .then(r => r.json())
      .then(d => setApps(d.applications || []))
      .catch(() => {});
  }, []);

  return (
    <div>
      <h2>Applications</h2>
      {apps.length === 0 && <div>No applications yet.</div>}
      {apps.map(a => (
        <div key={a.id} style={{ border: "1px solid #ddd", padding: 12, marginBottom: 8 }}>
          Application #{a.id} • Job {a.jobId} • Status: {a.status}
        </div>
      ))}
    </div>
  );
}

