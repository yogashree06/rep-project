const { Router } = require("express");
const router = Router();

const jobs = [];

router.get("/dashboard", (req, res) => {
  res.json({ jobsPosted: jobs.length, responses: 0, usage: { postsLeft: 10 } });
});

router.post("/jobs", (req, res) => {
  const { title, role, qualification, locations, lastDate, premium } = req.body || {};
  if (!title) return res.status(400).json({ message: "title required" });
  const job = {
    id: String(jobs.length + 1),
    title,
    role: role || title,
    qualification: qualification || "Any Graduate",
    locations: locations || [],
    lastDate: lastDate || null,
    premium: Boolean(premium)
  };
  jobs.push(job);
  res.status(201).json(job);
});

router.patch("/jobs/:id", (req, res) => {
  const job = jobs.find(j => j.id === req.params.id);
  if (!job) return res.status(404).json({ message: "Job not found" });
  Object.assign(job, req.body || {});
  res.json(job);
});

router.delete("/jobs/:id", (req, res) => {
  const idx = jobs.findIndex(j => j.id === req.params.id);
  if (idx === -1) return res.status(404).json({ message: "Job not found" });
  const [removed] = jobs.splice(idx, 1);
  res.json(removed);
});

module.exports = router;


