const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const multer = require("multer");
const fs = require("fs");
const path = require("path");

// It's assumed you have 'dotenv' installed and configured to load environment variables.
// If your server setup already handles environment variable loading (e.g., in a start script), 
// you can skip the 'require("dotenv").config()' line. Otherwise, keep it.
require("dotenv").config();

// Import routes and middleware
const jobRoutes = require("./routes/jobRoutes");
const applicationRoutes = require("./routes/applicationRoutes");
const { authenticateToken } = require("./middleware/auth");

const app = express();

// --- Middleware ---
app.use(cors()); // Allows frontend (localhost:3000, etc.) to communicate with backend (localhost:5000)
app.use(express.json()); // Parses incoming JSON requests
app.use("/uploads", express.static(path.join(__dirname, "uploads")));

// Ensure uploads directory exists
const uploadsDir = path.join(__dirname, "uploads");
if (!fs.existsSync(uploadsDir)) fs.mkdirSync(uploadsDir);

// Multer storage for file uploads
const storage = multer.diskStorage({
  destination: function(_req, _file, cb) { cb(null, uploadsDir); },
  filename: function(_req, file, cb) {
    const unique = Date.now() + "-" + Math.round(Math.random()*1e9);
    const safe = file.originalname.toLowerCase().replace(/[^a-z0-9.\-]+/g, "-");
    cb(null, unique + "-" + safe);
  }
});
const upload = multer({ storage });

// --- MongoDB Connection ---
const MONGODB_URI = process.env.MONGODB_URI || "mongodb://127.0.0.1:27017/jobhunt";
const PORT = process.env.PORT || 5000;

mongoose
  .connect(MONGODB_URI)
  .then(() => {
    console.log("MongoDB successfully connected!");
    
    // Start the server ONLY after the database connection is successful
    app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
  })
  .catch((e) => {
    console.error("MongoDB connection error:", e.message);
    // Exit the process if the database connection fails
    process.exit(1); 
  });


// --- Mongoose User Model (Schema) ---
// Note: We use firstName/lastName to match the input fields in your signup image.
const userSchema = new mongoose.Schema(
  {
    // The fields from your input form
    firstName: { type: String, required: true }, 
    lastName: { type: String, required: true },
    email: { type: String, unique: true, required: true },
    birthDate: { type: String, required: true }, // Keep as String for now, but consider Date type for full apps
    phone: String,
    
    // Security field
    passwordHash: { type: String, required: true },
  },
  { timestamps: true }
);

const User = mongoose.model("User", userSchema);


// --- Routes ---

// Health Check (Good for debugging/deployment)
app.get("/api/health", (req, res) => res.json({ status: "ok" }));

// Job routes
app.use("/api/jobs", jobRoutes);

// Application routes
app.use("/api/applications", applicationRoutes);

// Register (POST /api/auth/register)
app.post("/api/auth/register", async (req, res) => {
  try {
    // Destructure all expected fields from the request body
    const { firstName, lastName, email, password, birthDate, phone } = req.body || {};
    
    // Basic validation to ensure required fields are present
    if (!firstName || !lastName || !email || !password || !birthDate) {
      return res.status(400).json({ message: "All required fields must be provided." });
    }

    // 1. Check if user already exists
    const exists = await User.findOne({ email });
    if (exists) {
      return res.status(409).json({ message: "User already exists" });
    }

    // 2. Hash the password securely
    const passwordHash = await bcrypt.hash(password, 10);
    
    // 3. Create the new user document
    const doc = await User.create({ 
      firstName, 
      lastName, 
      email, 
      birthDate, 
      phone, 
      passwordHash 
    });

    // 4. Respond with success (201 Created)
    res.status(201).json({ 
      id: doc._id, 
      email: doc.email,
      firstName: doc.firstName,
      message: "Registration successful. Please log in."
    });

  } catch (e) {
    console.error("Registration error:", e);
    // 5. Respond with a server error
    res.status(500).json({ message: "Signup failed due to a server error." });
  }
});

// Login (POST /api/auth/login)
app.post("/api/auth/login", async (req, res) => {
  try {
    const { email, password } = req.body || {};
    
    if (!email || !password) {
        return res.status(400).json({ message: "Email and password are required." });
    }

    const user = await User.findOne({ email });
    if (!user) {
      return res.status(401).json({ message: "Invalid credentials" });
    }

    // Compare the provided password with the hashed password in the database
    const ok = await bcrypt.compare(password, user.passwordHash);
    if (!ok) {
      return res.status(401).json({ message: "Invalid credentials" });
    }

    // Create JWT
    const secret = process.env.JWT_SECRET || "dev-secret-please-change-in-production";
    const token = jwt.sign(
      { sub: String(user._id) }, 
      secret, 
      { expiresIn: "7d" } // Token expires in 7 days
    );

    // Respond with the token and essential user info
    res.json({ 
      token, 
      user: { 
        id: user._id, 
        email: user.email, 
        firstName: user.firstName,
        lastName: user.lastName
      } 
    });
  } catch (e) {
    console.error("Login error:", e);
    res.status(500).json({ message: "Login failed due to a server error." });
  }
});

// --- Note on Server Start ---
// The app.listen() call has been moved inside the mongoose.connect().then() block
// to ensure the server only starts accepting requests after the database is ready.

// --- Profile Schema & Routes ---
const profileSchema = new mongoose.Schema({
  userId: { type: String, index: true, unique: true },
  personal: {
    fullName: String,
    email: String,
    contact: String,
    city: String,
    photoUrl: String,
    signatureUrl: String
  },
  documents: {
    resumeUrl: String,
    certificateUrls: [String],
    achievements: String
  },
  interests: {
    field: String,
    why: String,
    preference: String
  }
}, { timestamps: true });

const Profile = mongoose.model("Profile", profileSchema);

app.get("/api/profiles/:userId", async (req, res) => {
  const doc = await Profile.findOne({ userId: req.params.userId });
  res.json({ profile: doc });
});

app.put(
  "/api/profiles/:userId",
  upload.fields([
    { name: "resumePdf", maxCount: 1 },
    { name: "photo", maxCount: 1 },
    { name: "signature", maxCount: 1 },
    { name: "certificates", maxCount: 10 }
  ]),
  async (req, res) => {
    try {
      const userId = req.params.userId;
      // Extract text fields
      const fullName = req.body.fullName || "";
      const email = req.body.email || "";
      const contact = req.body.contact || "";
      const city = req.body.city || "";
      const achievements = req.body.achievements || "";
      const field = req.body.field || "";
      const why = req.body.why || "";
      const preference = req.body.preference || "";

      const resumeUrl = req.files?.resumePdf?.[0] ? `/uploads/${req.files.resumePdf[0].filename}` : undefined;
      const photoUrl = req.files?.photo?.[0] ? `/uploads/${req.files.photo[0].filename}` : undefined;
      const signatureUrl = req.files?.signature?.[0] ? `/uploads/${req.files.signature[0].filename}` : undefined;
      const certificateUrls = (req.files?.certificates || []).map(f => `/uploads/${f.filename}`);

      const existing = await Profile.findOne({ userId });
      const payload = {
        userId,
        personal: {
          fullName,
          email,
          contact,
          city,
          photoUrl: photoUrl ?? (existing?.personal?.photoUrl ?? null),
          signatureUrl: signatureUrl ?? (existing?.personal?.signatureUrl ?? null)
        },
        documents: {
          resumeUrl: resumeUrl ?? (existing?.documents?.resumeUrl ?? null),
          certificateUrls: certificateUrls.length ? certificateUrls : (existing?.documents?.certificateUrls || []),
          achievements
        },
        interests: { field, why, preference }
      };

      const saved = await Profile.findOneAndUpdate(
        { userId },
        payload,
        { new: true, upsert: true }
      );
      res.json({ profile: saved });
    } catch (e) {
      console.error("Save profile error", e);
      res.status(500).json({ message: "Failed to save profile" });
    }
  }
);

// --- Companies / Employers Demo Data & Routes ---
const companies = [
  { id: "tcs", name: "TCS", emoji: "💼", branches: ["Mumbai","Bengaluru","Hyderabad","Chennai"], employees: [
    { id: "1", name: "Ananya Iyer", title: "Senior Developer", photoUrl: "https://i.pravatar.cc/150?img=1", email: "ananya.iyer@tcs.com", phone: "+91 90000 00001" },
    { id: "2", name: "Rohit Mehta", title: "Product Manager", photoUrl: "https://i.pravatar.cc/150?img=2", email: "rohit.mehta@tcs.com", phone: "+91 90000 00002" },
    { id: "3", name: "Sara Khan", title: "Data Scientist", photoUrl: "https://i.pravatar.cc/150?img=3", email: "sara.khan@tcs.com", phone: "+91 90000 00003" }
  ]},
  { id: "infosys", name: "Infosys", emoji: "🧠", branches: ["Bengaluru","Pune","Hyderabad","Mysuru"], employees: [
    { id: "1", name: "Kiran Rao", title: "Architect", photoUrl: "https://i.pravatar.cc/150?img=4", email: "kiran.rao@infosys.com", phone: "+91 90000 00004" },
    { id: "2", name: "Meera Joshi", title: "UX Lead", photoUrl: "https://i.pravatar.cc/150?img=5", email: "meera.joshi@infosys.com", phone: "+91 90000 00005" },
    { id: "3", name: "Aditya Verma", title: "QA Manager", photoUrl: "https://i.pravatar.cc/150?img=6", email: "aditya.verma@infosys.com", phone: "+91 90000 00006" }
  ]},
  { id: "wipro", name: "Wipro", emoji: "🌐", branches: ["Bengaluru","Hyderabad","Pune","Chennai"], employees: [
    { id: "1", name: "Priya Menon", title: "Scrum Master", photoUrl: "https://i.pravatar.cc/150?img=7", email: "priya.menon@wipro.com", phone: "+91 90000 00007" },
    { id: "2", name: "Vikram Singh", title: "SRE", photoUrl: "https://i.pravatar.cc/150?img=8", email: "vikram.singh@wipro.com", phone: "+91 90000 00008" },
    { id: "3", name: "Nisha Patel", title: "HR Partner", photoUrl: "https://i.pravatar.cc/150?img=9", email: "nisha.patel@wipro.com", phone: "+91 90000 00009" }
  ]},
  { id: "hcl", name: "HCL", emoji: "⚙️", branches: ["Noida","Chennai","Bengaluru","Hyderabad"], employees: [
    { id: "1", name: "Arjun Desai", title: "DevOps Engineer", photoUrl: "https://i.pravatar.cc/150?img=10", email: "arjun.desai@hcl.com", phone: "+91 90000 00010" },
    { id: "2", name: "Sneha Kapoor", title: "Business Analyst", photoUrl: "https://i.pravatar.cc/150?img=11", email: "sneha.kapoor@hcl.com", phone: "+91 90000 00011" },
    { id: "3", name: "Rahul Nair", title: "Cloud Engineer", photoUrl: "https://i.pravatar.cc/150?img=12", email: "rahul.nair@hcl.com", phone: "+91 90000 00012" }
  ]},
  { id: "techm", name: "Tech Mahindra", emoji: "🛰️", branches: ["Pune","Hyderabad","Noida","Bengaluru"], employees: [
    { id: "1", name: "Aisha Ahmed", title: "AI Engineer", photoUrl: "https://i.pravatar.cc/150?img=13", email: "aisha.ahmed@techm.com", phone: "+91 90000 00013" },
    { id: "2", name: "Gautam Das", title: "Security Analyst", photoUrl: "https://i.pravatar.cc/150?img=14", email: "gautam.das@techm.com", phone: "+91 90000 00014" },
    { id: "3", name: "Lavanya Reddy", title: "Support Lead", photoUrl: "https://i.pravatar.cc/150?img=15", email: "lavanya.reddy@techm.com", phone: "+91 90000 00015" }
  ]},
  { id: "cognizant", name: "Cognizant", emoji: "🧩", branches: ["Chennai","Kochi","Kolkata","Pune"], employees: [
    { id: "1", name: "Devika S", title: "Consultant", photoUrl: "https://i.pravatar.cc/150?img=16", email: "devika.s@cognizant.com", phone: "+91 90000 00016" },
    { id: "2", name: "Harish Kumar", title: "Engineer", photoUrl: "https://i.pravatar.cc/150?img=17", email: "harish.kumar@cognizant.com", phone: "+91 90000 00017" },
    { id: "3", name: "Pooja Gupta", title: "Designer", photoUrl: "https://i.pravatar.cc/150?img=18", email: "pooja.gupta@cognizant.com", phone: "+91 90000 00018" }
  ]},
  { id: "accenture", name: "Accenture", emoji: "✨", branches: ["Bengaluru","Hyderabad","Pune","Gurgaon"], employees: [
    { id: "1", name: "Kavya Jain", title: "Consultant", photoUrl: "https://i.pravatar.cc/150?img=19", email: "kavya.jain@accenture.com", phone: "+91 90000 00019" },
    { id: "2", name: "Prateek Shah", title: "Engineer", photoUrl: "https://i.pravatar.cc/150?img=20", email: "prateek.shah@accenture.com", phone: "+91 90000 00020" },
    { id: "3", name: "Riya Sen", title: "Analyst", photoUrl: "https://i.pravatar.cc/150?img=21", email: "riya.sen@accenture.com", phone: "+91 90000 00021" }
  ]},
  { id: "google", name: "Google", emoji: "🔎", branches: ["Hyderabad","Bengaluru","Mumbai"], employees: [
    { id: "1", name: "Neeraj Kulkarni", title: "Software Engineer", photoUrl: "https://i.pravatar.cc/150?img=22", email: "neeraj@google.com", phone: "+91 90000 00022" },
    { id: "2", name: "Isha Agarwal", title: "Product Designer", photoUrl: "https://i.pravatar.cc/150?img=23", email: "isha@google.com", phone: "+91 90000 00023" },
    { id: "3", name: "Sameer Bhat", title: "TPM", photoUrl: "https://i.pravatar.cc/150?img=24", email: "sameer@google.com", phone: "+91 90000 00024" }
  ]},
  { id: "microsoft", name: "Microsoft", emoji: "🪟", branches: ["Hyderabad","Noida","Bengaluru"], employees: [
    { id: "1", name: "Ankit Tiwari", title: "PM", photoUrl: "https://i.pravatar.cc/150?img=25", email: "ankit@microsoft.com", phone: "+91 90000 00025" },
    { id: "2", name: "Tanya Sharma", title: "Engineer", photoUrl: "https://i.pravatar.cc/150?img=26", email: "tanya@microsoft.com", phone: "+91 90000 00026" },
    { id: "3", name: "Bhavesh Joshi", title: "Support", photoUrl: "https://i.pravatar.cc/150?img=27", email: "bhavesh@microsoft.com", phone: "+91 90000 00027" }
  ]},
  { id: "amazon", name: "Amazon", emoji: "📦", branches: ["Hyderabad","Bengaluru","Chennai"], employees: [
    { id: "1", name: "Rohini S", title: "SDE", photoUrl: "https://i.pravatar.cc/150?img=28", email: "rohini@amazon.com", phone: "+91 90000 00028" },
    { id: "2", name: "Mohit K", title: "BIE", photoUrl: "https://i.pravatar.cc/150?img=29", email: "mohit@amazon.com", phone: "+91 90000 00029" },
    { id: "3", name: "Shweta P", title: "SDM", photoUrl: "https://i.pravatar.cc/150?img=30", email: "shweta@amazon.com", phone: "+91 90000 00030" }
  ]}
];

app.get("/api/companies", (_req, res) => {
  res.json(companies.map(({ id, name, emoji }) => ({ id, name, emoji })));
});

app.get("/api/companies/:id", (req, res) => {
  const c = companies.find(x => x.id === req.params.id);
  if (!c) return res.status(404).json({ message: "Company not found" });
  res.json(c);
});

app.get("/api/companies/:id/employees/:empId", (req, res) => {
  const c = companies.find(x => x.id === req.params.id);
  if (!c) return res.status(404).json({ message: "Company not found" });
  const e = c.employees.find(x => x.id === req.params.empId);
  if (!e) return res.status(404).json({ message: "Employee not found" });
  res.json({ company: { id: c.id, name: c.name, emoji: c.emoji }, employee: e });
});

// --- Employer Leads (Post a Job form) ---
const employerLeadSchema = new mongoose.Schema({
  contactName: String,
  companyName: String,
  email: String,
  phone: String,
  employeesCount: String
}, { timestamps: true });

const EmployerLead = mongoose.model("EmployerLead", employerLeadSchema);

app.post("/api/employers/leads", async (req, res) => {
  try {
    const { contactName, companyName, email, phone, employeesCount } = req.body || {};
    if (!contactName || !companyName || !email || !phone) {
      return res.status(400).json({ message: "All fields are required" });
    }
    const lead = await EmployerLead.create({ contactName, companyName, email, phone, employeesCount });
    res.status(201).json({ id: lead._id });
  } catch (e) {
    console.error("Lead create error", e);
    res.status(500).json({ message: "Failed to save lead" });
  }
});