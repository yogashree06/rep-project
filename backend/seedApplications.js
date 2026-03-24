const mongoose = require("mongoose");
require("dotenv").config();

const Job = require("./models/jobModel");
const Application = require("./models/applicationModel");

// Sample application data
const sampleApplications = [
  {
    applicantName: "Priya Sharma",
    applicantEmail: "priya.sharma@email.com",
    applicantResume: "https://example.com/resumes/priya-resume.pdf",
    appliedDate: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000) // 2 days ago
  },
  {
    applicantName: "Rahul Kumar",
    applicantEmail: "rahul.kumar@email.com",
    applicantResume: "https://example.com/resumes/rahul-resume.pdf",
    appliedDate: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000) // 1 day ago
  },
  {
    applicantName: "Ananya Singh",
    applicantEmail: "ananya.singh@email.com",
    applicantResume: "https://example.com/resumes/ananya-resume.pdf",
    appliedDate: new Date(Date.now() - 3 * 60 * 60 * 1000) // 3 hours ago
  },
  {
    applicantName: "Vikram Patel",
    applicantEmail: "vikram.patel@email.com",
    applicantResume: "",
    appliedDate: new Date(Date.now() - 5 * 60 * 60 * 1000) // 5 hours ago
  },
  {
    applicantName: "Sneha Reddy",
    applicantEmail: "sneha.reddy@email.com",
    applicantResume: "https://example.com/resumes/sneha-resume.pdf",
    appliedDate: new Date(Date.now() - 12 * 60 * 60 * 1000) // 12 hours ago
  }
];

// Seed function
async function seedApplications() {
  try {
    // Connect to MongoDB
    const MONGODB_URI = process.env.MONGODB_URI || "mongodb://127.0.0.1:27017/jobhunt";
    await mongoose.connect(MONGODB_URI);
    console.log("MongoDB connected for seeding applications");

    // Get all jobs
    const jobs = await Job.find({});
    if (jobs.length === 0) {
      console.log("No jobs found in database. Please seed jobs first using: npm run seed");
      await mongoose.connection.close();
      process.exit(1);
    }

    // Clear existing applications
    await Application.deleteMany({});
    console.log("Cleared existing applications");

    // Add applications to first 3 jobs (for demonstration)
    const applicationsToInsert = [];
    for (let i = 0; i < Math.min(3, jobs.length); i++) {
      const job = jobs[i];
      const numApplications = Math.floor(Math.random() * 3) + 1; // 1-3 applications per job
      
      for (let j = 0; j < numApplications; j++) {
        const appIndex = Math.floor(Math.random() * sampleApplications.length);
        const appData = { ...sampleApplications[appIndex], jobId: job._id };
        applicationsToInsert.push(appData);
      }
    }

    // Insert sample applications
    if (applicationsToInsert.length > 0) {
      const insertedApplications = await Application.insertMany(applicationsToInsert);
      console.log(`Successfully inserted ${insertedApplications.length} applications for ${Math.min(3, jobs.length)} jobs`);
    }

    // Close connection
    await mongoose.connection.close();
    console.log("Application seed completed successfully!");
    process.exit(0);
  } catch (error) {
    console.error("Application seed error:", error);
    await mongoose.connection.close();
    process.exit(1);
  }
}

// Run seed
seedApplications();

