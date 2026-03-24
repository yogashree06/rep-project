const express = require("express");
const router = express.Router();
const Application = require("../models/applicationModel");
const { authenticateToken } = require("../middleware/auth");

// POST /api/applications - Submit a job application
router.post("/", async (req, res) => {
  try {
    const { jobId, applicantName, applicantEmail, applicantResume } = req.body;
    
    // Validation
    if (!jobId || !applicantName || !applicantEmail) {
      return res.status(400).json({ 
        message: "Missing required fields: jobId, applicantName, applicantEmail" 
      });
    }

    // Create application
    const application = await Application.create({
      jobId,
      applicantName,
      applicantEmail,
      applicantResume: applicantResume || ""
    });

    res.status(201).json({ 
      message: "Application submitted successfully",
      application 
    });
  } catch (error) {
    console.error("Error submitting application:", error);
    res.status(500).json({ 
      message: "Error submitting application", 
      error: error.message 
    });
  }
});

// GET /api/applications/:jobId - Get all applicants for a specific job (admin only)
router.get("/:jobId", authenticateToken, async (req, res) => {
  try {
    const applications = await Application.find({ jobId: req.params.jobId })
      .sort({ appliedDate: -1 }); // Most recent first

    res.json({ applications });
  } catch (error) {
    console.error("Error fetching applications:", error);
    res.status(500).json({ 
      message: "Error fetching applications", 
      error: error.message 
    });
  }
});

module.exports = router;

