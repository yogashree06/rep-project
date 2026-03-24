const express = require("express");
const cors = require("cors");

const app = express();

// --- Middleware ---
app.use(cors()); // Allows frontend (localhost:3000, etc.) to communicate with backend (localhost:5000)
app.use(express.json()); // Parses incoming JSON requests

const PORT = process.env.PORT || 5000;

// --- Routes ---

// Health Check (Good for debugging/deployment)
app.get("/api/health", (req, res) => res.json({ status: "ok" }));

// Mock login endpoint
app.post("/api/auth/login", async (req, res) => {
  try {
    const { email, password } = req.body || {};
    
    if (!email || !password) {
        return res.status(400).json({ message: "Email and password are required." });
    }

    // Mock authentication - accept any email/password for now
    if (email && password) {
      // Create mock JWT token
      const mockToken = "mock-jwt-token-" + Date.now();
      
      // Respond with the token and mock user info
      res.json({ 
        token: mockToken, 
        user: { 
          id: "mock-user-id", 
          email: email, 
          firstName: "Mock",
          lastName: "User"
        } 
      });
    } else {
      res.status(401).json({ message: "Invalid credentials" });
    }
  } catch (e) {
    console.error("Login error:", e);
    res.status(500).json({ message: "Login failed due to a server error." });
  }
});

// Mock register endpoint
app.post("/api/auth/register", async (req, res) => {
  try {
    const { firstName, lastName, email, password, birthDate, phone } = req.body || {};
    
    if (!firstName || !lastName || !email || !password || !birthDate) {
      return res.status(400).json({ message: "All required fields must be provided." });
    }

    // Mock successful registration
    res.status(201).json({ 
      id: "mock-user-id-" + Date.now(), 
      email: email,
      firstName: firstName,
      message: "Registration successful. Please log in."
    });

  } catch (e) {
    console.error("Registration error:", e);
    res.status(500).json({ message: "Signup failed due to a server error." });
  }
});

// Mock points endpoint
app.get("/api/points", (req, res) => {
  res.json({
    currentPoints: 450,
    level: "Silver",
    nextLevelThreshold: 500,
    recentActivity: [
      { id: 1, action: 'Daily Login', points: 5, date: '2024-01-15', icon: '🌅' },
      { id: 2, action: 'Applied for Job', points: 10, date: '2024-01-15', icon: '💼' },
      { id: 3, action: 'Completed Profile', points: 50, date: '2024-01-14', icon: '✅' }
    ]
  });
});

// Mock leaderboard endpoint
app.get("/api/leaderboard", (req, res) => {
  res.json({
    leaderboard: [
      { id: 1, name: 'Priya Sharma', level: 'Platinum', weeklyPoints: 245, photoUrl: 'https://i.pravatar.cc/150?img=1' },
      { id: 2, name: 'Rahul Kumar', level: 'Gold', weeklyPoints: 198, photoUrl: 'https://i.pravatar.cc/150?img=2' },
      { id: 3, name: 'Ananya Singh', level: 'Gold', weeklyPoints: 187, photoUrl: 'https://i.pravatar.cc/150?img=3' },
      { id: 4, name: 'Vikram Patel', level: 'Silver', weeklyPoints: 156, photoUrl: 'https://i.pravatar.cc/150?img=4' },
      { id: 5, name: 'Sneha Reddy', level: 'Silver', weeklyPoints: 142, photoUrl: 'https://i.pravatar.cc/150?img=5' }
    ],
    currentUser: {
      id: 'current',
      name: 'You',
      level: 'Silver',
      weeklyPoints: 134,
      rank: 4,
      photoUrl: 'https://i.pravatar.cc/150?img=current'
    },
    weekInfo: {
      weekNumber: 1,
      year: 2024,
      endDate: '2024-01-21'
    }
  });
});

// Start the server
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
  console.log(`Health check: http://localhost:${PORT}/api/health`);
});
