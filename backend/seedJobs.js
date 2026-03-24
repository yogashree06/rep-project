const mongoose = require("mongoose");
require("dotenv").config();

const Job = require("./models/jobModel");

// Sample seed data
const sampleJobs = [
  {
    title: "Junior Frontend Developer",
    company: "Tech Solutions Inc",
    location: "Chennai",
    category: "IT",
    description: "We're looking for a passionate frontend developer to join our team. Work on cutting-edge web applications using React and modern JavaScript.",
    type: "Full-time",
    salary: "₹4-6 LPA",
    eligibility: "BE/BTech in CS/IT, 0-2 years experience",
    premium: false
  },
  {
    title: "Graduate Trainee Engineer",
    company: "Digital Innovations Pvt Ltd",
    location: "Bengaluru",
    category: "IT",
    description: "Perfect opportunity for fresh graduates to kickstart their career in software development. Comprehensive training provided.",
    type: "Internship",
    salary: "₹20,000-25,000/month",
    eligibility: "BE/BTech any stream, 0-1 years",
    premium: true
  },
  {
    title: "Backend Developer",
    company: "Cloud Services Co",
    location: "Hyderabad",
    category: "IT",
    description: "Exciting role for backend developers to work with Node.js, MongoDB, and AWS. Join our growing team!",
    type: "Full-time",
    salary: "₹6-9 LPA",
    eligibility: "BE/BTech in CS/IT, 1-3 years experience",
    premium: false
  },
  {
    title: "Python Developer - Walk-In",
    company: "Data Analytics Hub",
    location: "Pune",
    category: "IT",
    description: "Walk-in opportunity for Python developers! Bring your resume and portfolio. Immediate openings available.",
    type: "Walk-in",
    salary: "₹5-7 LPA",
    eligibility: "BE/BTech in CS/IT, 0-2 years",
    premium: false
  },
  {
    title: "React Native Developer",
    company: "Mobile First Apps",
    location: "Mumbai",
    category: "IT",
    description: "Build amazing mobile apps with React Native. Work on exciting projects for iOS and Android platforms.",
    type: "Full-time",
    salary: "₹7-10 LPA",
    eligibility: "BE/BTech in CS/IT, 2-4 years experience",
    premium: true
  },
  {
    title: "JavaScript Intern",
    company: "Web Solutions Ltd",
    location: "Delhi",
    category: "IT",
    description: "Internship opportunity for JavaScript enthusiasts. Learn from industry experts and work on real projects.",
    type: "Internship",
    salary: "₹15,000/month",
    eligibility: "BE/BTech, MCA or equivalent, 0 years",
    premium: false
  },
  {
    title: "DevOps Engineer",
    company: "Infrastructure Solutions",
    location: "Bengaluru",
    category: "IT",
    description: "Join our DevOps team and manage cloud infrastructure using AWS, Docker, and Kubernetes.",
    type: "Full-time",
    salary: "₹8-12 LPA",
    eligibility: "BE/BTech in CS/IT, 2-5 years experience",
    premium: true
  },
  {
    title: "Java Developer - Walk-In",
    company: "Enterprise Software Inc",
    location: "Chennai",
    category: "IT",
    description: "Walk-in event for Java developers! Bring your laptop and previous work samples. On-the-spot interviews!",
    type: "Walk-in",
    salary: "₹6-8 LPA",
    eligibility: "BE/BTech in CS/IT, 1-3 years",
    premium: false
  },
  {
    title: "UI/UX Designer",
    company: "Creative Designs Studio",
    location: "Mumbai",
    category: "Design",
    description: "We're seeking a talented UI/UX designer to create beautiful and intuitive user interfaces for web and mobile.",
    type: "Full-time",
    salary: "₹4-7 LPA",
    eligibility: "BE/BTech, B.Des or equivalent, 0-2 years",
    premium: false
  },
  {
    title: "Data Scientist",
    company: "AI & Analytics Co",
    location: "Hyderabad",
    category: "Data Science",
    description: "Work with machine learning algorithms and big data. Join our AI team to solve complex business problems.",
    type: "Full-time",
    salary: "₹10-15 LPA",
    eligibility: "BE/BTech, MTech, PhD in CS/IT/Math, 0-3 years",
    premium: true
  },
  {
    title: "QA Engineer",
    company: "Quality Assurance Hub",
    location: "Pune",
    category: "IT",
    description: "Ensure software quality by designing and executing test cases. Manual and automation testing opportunities.",
    type: "Full-time",
    salary: "₹3-5 LPA",
    eligibility: "BE/BTech in CS/IT, 0-2 years",
    premium: false
  },
  {
    title: "Full Stack Developer",
    company: "End-to-End Solutions",
    location: "Bengaluru",
    category: "IT",
    description: "Build complete web applications from frontend to backend. Work with MERN stack and modern frameworks.",
    type: "Full-time",
    salary: "₹8-12 LPA",
    eligibility: "BE/BTech in CS/IT, 2-4 years experience",
    premium: true
  },
  {
    title: "Cloud Engineer - Walk-In",
    company: "Cloud Infrastructure Co",
    location: "Delhi",
    category: "IT",
    description: "Walk-in for cloud engineer positions! AWS, Azure, GCP certified professionals preferred.",
    type: "Walk-in",
    salary: "₹7-10 LPA",
    eligibility: "BE/BTech in CS/IT, 1-3 years, Cloud cert preferred",
    premium: false
  },
  {
    title: "Angular Developer",
    company: "Frontend Frameworks Inc",
    location: "Chennai",
    category: "IT",
    description: "Build responsive web applications with Angular. Work on enterprise-level projects with a modern tech stack.",
    type: "Full-time",
    salary: "₹5-8 LPA",
    eligibility: "BE/BTech in CS/IT, 1-3 years experience",
    premium: false
  },
  {
    title: "Machine Learning Intern",
    company: "Deep Learning Labs",
    location: "Bengaluru",
    category: "Data Science",
    description: "Internship for ML enthusiasts! Work on real-world AI projects and learn from industry veterans.",
    type: "Internship",
    salary: "₹25,000/month + Certificate",
    eligibility: "MTech, MCA, or BE/BTech with ML course, 0-1 years",
    premium: true
  }
];

// Seed function
async function seedJobs() {
  try {
    // Connect to MongoDB
    const MONGODB_URI = process.env.MONGODB_URI || "mongodb://127.0.0.1:27017/jobhunt";
    await mongoose.connect(MONGODB_URI);
    console.log("MongoDB connected for seeding");

    // Clear existing jobs
    await Job.deleteMany({});
    console.log("Cleared existing jobs");

    // Insert sample jobs
    const insertedJobs = await Job.insertMany(sampleJobs);
    console.log(`Successfully inserted ${insertedJobs.length} jobs`);

    // Close connection
    await mongoose.connection.close();
    console.log("Seed completed successfully!");
    process.exit(0);
  } catch (error) {
    console.error("Seed error:", error);
    process.exit(1);
  }
}

// Run seed
seedJobs();

