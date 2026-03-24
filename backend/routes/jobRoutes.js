const express = require("express");
const router = express.Router();
const Job = require("../models/jobModel");
const { authenticateToken } = require("../middleware/auth");

// GET /api/jobs - Filter by keyword, location, category using query params
router.get("/", async (req, res) => {
  try {
    const { keyword, location, category } = req.query;
    
    // Build filter object dynamically based on provided query params
    const filter = {};
    
    if (location) {
      filter.location = { $regex: new RegExp(location, "i") }; // Case-insensitive match
    }
    
    if (category) {
      filter.category = { $regex: new RegExp(category, "i") }; // Case-insensitive match
    }
    
    let jobs = await Job.find(filter);
    
    // If keyword is provided, filter in JavaScript for title/company/description match
    if (keyword) {
      const keywordLower = keyword.toLowerCase();
      jobs = jobs.filter(job => 
        job.title.toLowerCase().includes(keywordLower) ||
        job.company.toLowerCase().includes(keywordLower) ||
        job.description.toLowerCase().includes(keywordLower)
      );
    }
    
    res.json({ jobs });
  } catch (error) {
    console.error("Error fetching jobs:", error);
    res.status(500).json({ message: "Error fetching jobs", error: error.message });
  }
});

// GET /api/categories - Return all unique categories
router.get("/categories", async (req, res) => {
  try {
    const categories = await Job.distinct("category");
    res.json({ categories });
  } catch (error) {
    console.error("Error fetching categories:", error);
    res.status(500).json({ message: "Error fetching categories", error: error.message });
  }
});

// GET /api/locations - Return all unique locations
router.get("/locations", async (req, res) => {
  try {
    const locations = await Job.distinct("location");
    res.json({ locations });
  } catch (error) {
    console.error("Error fetching locations:", error);
    res.status(500).json({ message: "Error fetching locations", error: error.message });
  }
});

// GET /api/jobs/:id - Get single job by ID
router.get("/:id", async (req, res) => {
  try {
    const job = await Job.findById(req.params.id);
    if (!job) {
      return res.status(404).json({ message: "Job not found" });
    }
    res.json(job);
  } catch (error) {
    console.error("Error fetching job:", error);
    res.status(500).json({ message: "Error fetching job", error: error.message });
  }
});

// ============== ADMIN ROUTES (JWT Protected) ==============

// POST /api/jobs - Create a new job (Admin only)
router.post("/", authenticateToken, async (req, res) => {
  try {
    const { title, company, location, category, description, type, salary, eligibility, premium } = req.body;
    
    if (!title || !company || !location || !category || !description || !type || !salary || !eligibility) {
      return res.status(400).json({ message: "Missing required fields" });
    }

    const job = await Job.create({
      title,
      company,
      location,
      category,
      description,
      type,
      salary,
      eligibility,
      premium: premium || false
    });

    res.status(201).json({ message: "Job created successfully", job });
  } catch (error) {
    console.error("Error creating job:", error);
    res.status(500).json({ message: "Error creating job", error: error.message });
  }
});

// PUT /api/jobs/:id - Update a job (Admin only)
router.put("/:id", authenticateToken, async (req, res) => {
  try {
    const job = await Job.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );

    if (!job) {
      return res.status(404).json({ message: "Job not found" });
    }

    res.json({ message: "Job updated successfully", job });
  } catch (error) {
    console.error("Error updating job:", error);
    res.status(500).json({ message: "Error updating job", error: error.message });
  }
});

// DELETE /api/jobs/:id - Delete a job (Admin only)
router.delete("/:id", authenticateToken, async (req, res) => {
  try {
    const job = await Job.findByIdAndDelete(req.params.id);

    if (!job) {
      return res.status(404).json({ message: "Job not found" });
    }

    res.json({ message: "Job deleted successfully", job });
  } catch (error) {
    console.error("Error deleting job:", error);
    res.status(500).json({ message: "Error deleting job", error: error.message });
  }
});

module.exports = router;

