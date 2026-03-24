# Job Search Backend Integration - Complete Guide

## ✅ Implementation Summary

This document describes the complete backend + frontend integration for the JobHunt job search feature.

### Backend Components Created

1. **`models/jobModel.js`** - Mongoose schema for job documents
2. **`routes/jobRoutes.js`** - Express routes for job endpoints
3. **`seedJobs.js`** - Sample data seeding script
4. **`server.js`** (updated) - Integrated job routes into main server

### Frontend Components Updated

1. **`frontend/src/pages/Jobs.jsx`** - Complete backend integration with Axios
2. **`frontend/package.json`** - Added axios dependency

---

## 🗄️ Database Schema

```javascript
const jobSchema = new mongoose.Schema({
  title: String,
  company: String,
  location: String,
  category: String,
  description: String,
  type: String, // e.g., Internship, Walk-in, Full-time
  salary: String,
  eligibility: String,
  premium: Boolean,
  postedDate: { type: Date, default: Date.now }
});
```

---

## 🔌 API Endpoints

### GET `/api/jobs`
Filter jobs by keyword, location, and category.

**Query Parameters:**
- `keyword` - Search in title, company, and description
- `location` - Filter by location (case-insensitive)
- `category` - Filter by category (case-insensitive)

**Example:**
```
GET /api/jobs?keyword=developer&location=Chennai&category=IT
```

**Response:**
```json
{
  "jobs": [
    {
      "_id": "...",
      "title": "Junior Frontend Developer",
      "company": "Tech Solutions Inc",
      "location": "Chennai",
      "category": "IT",
      "description": "...",
      "type": "Full-time",
      "salary": "₹4-6 LPA",
      "eligibility": "BE/BTech in CS/IT, 0-2 years experience",
      "premium": false,
      "postedDate": "2024-01-15T..."
    }
  ]
}
```

### GET `/api/jobs/categories`
Get all unique categories.

**Response:**
```json
{
  "categories": ["Data Science", "Design", "IT"]
}
```

### GET `/api/jobs/locations`
Get all unique locations.

**Response:**
```json
{
  "locations": ["Bengaluru", "Chennai", "Delhi", "Hyderabad", "Mumbai", "Pune"]
}
```

### GET `/api/jobs/:id`
Get a single job by ID.

**Response:**
```json
{
  "_id": "...",
  "title": "...",
  "company": "...",
  ...
}
```

---

## 🚀 Setup Instructions

### 1. Install Dependencies

Backend dependencies are already installed. For the frontend:

```bash
cd frontend
npm install axios
```

### 2. Seed the Database

Run the seed script to populate the database with sample data:

```bash
cd backend
npm run seed
```

This will:
- Clear any existing jobs
- Insert 15 sample job listings
- Categories: IT, Design, Data Science
- Locations: Bengaluru, Chennai, Delhi, Hyderabad, Mumbai, Pune
- Types: Full-time, Internship, Walk-in

### 3. Start the Backend Server

```bash
cd backend
npm start
```

Server will run on `http://localhost:5000`

### 4. Start the Frontend Server

```bash
cd frontend
npm run dev
```

Frontend will run on `http://localhost:5173`

---

## 🎯 Frontend Integration Details

### Key Features

1. **Dynamic Search**: Real-time job filtering as user types
2. **Loading States**: Shows "Searching..." while fetching
3. **Empty States**: Shows "No jobs found" when no results
4. **Dynamic Dropdowns**: Categories and locations fetched from API
5. **URL Parameters**: Supports query params for sharing/bookmarking

### Implementation Pattern

```javascript
// Fetch jobs based on filters
useEffect(() => {
  const fetchJobs = async () => {
    setLoading(true);
    try {
      const params = {};
      if (query) params.keyword = query;
      if (location) params.location = location;
      if (category) params.category = category;

      const res = await axios.get(`${API_BASE}/api/jobs`, { params });
      setJobs(res.data.jobs || []);
    } catch (err) {
      console.error("Error fetching jobs:", err);
      setJobs([]);
    } finally {
      setLoading(false);
    }
  };

  fetchJobs();
}, [query, location, category]);
```

---

## 🧪 Testing the Integration

### Test Backend Endpoints

```bash
# Get all jobs
curl http://localhost:5000/api/jobs

# Filter by keyword
curl http://localhost:5000/api/jobs?keyword=developer

# Filter by location
curl http://localhost:5000/api/jobs?location=Chennai

# Filter by category
curl http://localhost:5000/api/jobs?category=IT

# Combined filters
curl "http://localhost:5000/api/jobs?keyword=developer&location=Chennai&category=IT"

# Get categories
curl http://localhost:5000/api/jobs/categories

# Get locations
curl http://localhost:5000/api/jobs/locations
```

### Test Frontend

1. Navigate to `http://localhost:5173/jobs`
2. Try typing in the search box
3. Select different locations from the dropdown
4. Select different categories from the dropdown
5. Verify results update in real-time

---

## 📊 Sample Data

The seed script creates 15 diverse job listings:

**Categories:**
- IT (11 jobs)
- Design (1 job)
- Data Science (3 jobs)

**Types:**
- Full-time
- Internship
- Walk-in

**Locations:**
- Bengaluru, Chennai, Delhi, Hyderabad, Mumbai, Pune

**Premium Jobs:**
- Marked with 🌟 prefix
- 6 premium job listings

---

## 🔧 Configuration

### MongoDB Connection

Default connection string: `mongodb://127.0.0.1:27017/jobhunt`

Override with environment variable:
```bash
MONGODB_URI=mongodb://localhost:27017/jobhunt
```

### API Base URL

Frontend uses: `http://localhost:5000`

Override with environment variable:
```bash
VITE_API_BASE=http://localhost:5000
```

### CORS Configuration

Backend allows all origins:
```javascript
app.use(cors());
```

For production, configure specific origins:
```javascript
app.use(cors({
  origin: 'http://localhost:5173'
}));
```

---

## ✅ Requirements Checklist

- ✅ Express app with server.js
- ✅ Models/jobModel.js with Mongoose schema
- ✅ Routes/jobRoutes.js with all endpoints
- ✅ CORS enabled for localhost:5173
- ✅ GET /api/jobs with filtering
- ✅ GET /api/categories endpoint
- ✅ GET /api/locations endpoint
- ✅ Sample seed data (15 jobs)
- ✅ Axios frontend integration
- ✅ Loading and empty states
- ✅ Dynamic dropdowns
- ✅ Real-time search filtering
- ✅ All endpoints tested and working

---

## 🎉 Result

Users can now:
1. Search jobs by keyword in real-time
2. Filter by location using dropdown
3. Filter by category using dropdown
4. See loading states during fetch
5. See "No jobs found" when appropriate
6. View job details and apply

The integration is complete and fully functional!

