const { Router } = require("express");
const router = Router();

const applications = [];

router.post("/", (req, res) => {
  const { jobId, userId } = req.body || {};
  if (!jobId || !userId) return res.status(400).json({ message: "jobId and userId required" });
  const app = { id: String(applications.length + 1), jobId, userId, status: "applied" };
  applications.push(app);
  res.status(201).json(app);
});

router.get("/user/:userId", (req, res) => {
  const list = applications.filter(a => a.userId === req.params.userId);
  res.json({ applications: list });
});

router.patch("/:id", (req, res) => {
  const { status } = req.body || {};
  const app = applications.find(a => a.id === req.params.id);
  if (!app) return res.status(404).json({ message: "Application not found" });
  if (status) app.status = status;
  res.json(app);
});

module.exports = router;


