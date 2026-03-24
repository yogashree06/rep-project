const { Router } = require("express");
const router = Router();

const jobs = [
  { id: "1", title: "Junior Frontend Developer", company: "Acme Corp", location: "Remote", category: "IT", type: "Full-time", salary: "₹4-6 LPA", eligibility: "BE/BTech, 0-1 years", premium: false },
  { id: "2", title: "Graduate Trainee Engineer", company: "Globex", location: "Bengaluru", category: "IT", type: "Internship", salary: "₹20,000/month", eligibility: "+2/Graduate, 0 years", premium: true }
];

router.get("/", (req, res) => {
  const { q, location, category } = req.query;
  let result = jobs;
  if (q) {
    const needle = String(q).toLowerCase();
    result = result.filter(j => j.title.toLowerCase().includes(needle) || j.company.toLowerCase().includes(needle));
  }
  if (location) result = result.filter(j => j.location.toLowerCase() === String(location).toLowerCase());
  if (category) result = result.filter(j => j.category.toLowerCase() === String(category).toLowerCase());
  res.json({ jobs: result });
});

router.get("/:id", (req, res) => {
  const job = jobs.find(j => j.id === req.params.id);
  if (!job) return res.status(404).json({ message: "Job not found" });
  res.json(job);
});

module.exports = router;


