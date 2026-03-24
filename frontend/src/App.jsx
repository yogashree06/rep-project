import React from "react";
import { BrowserRouter, Routes, Route, Link, NavLink, useNavigate } from "react-router-dom";
import "./styles.css";
import "./styles/points-system.css";
import "./styles/leaderboard.css";
import Home from "./pages/Home.jsx";
import Jobs from "./pages/Jobs.jsx";
import Applications from "./pages/Applications.jsx";
import Profile from "./pages/Profile.jsx";
import Employer from "./pages/Employer.jsx";
import Admin from "./pages/Admin.jsx";
import Login from "./pages/Login.jsx";
import Signup from "./pages/Signup.jsx";
import RequireAuth from "../src/RequireAuth.jsx";
import PointsSystem from "./pages/PointsSystem.jsx";
import Leaderboard from "./pages/Leaderboard.jsx";
import AboutUs from "./pages/AboutUs.jsx";
import ContactUs from "./pages/ContactUs.jsx";

function Navigation() {
  const navigate = useNavigate();
  
  const handleMegaMenuClick = (type, value) => {
    const params = new URLSearchParams();
    if (type === 'category') params.set('category', value);
    if (type === 'qualification') params.set('qualification', value);
    if (type === 'city') params.set('location', value);
    navigate(`/jobs?${params.toString()}`);
  };

  return (
    <>
        <header className="nav nav-app">
          <div className="nav-inner">
            <Link to="/" className="brand">JobHunt</Link>
            <nav className="links app-links">
              <span className="menu">
                <NavLink to="/jobs" className="menu-trigger">Jobs</NavLink>
                <div className="mega" role="menu" aria-label="Jobs mega menu">
                  <div className="mega-grid">
                    <div className="mega-col">
                      <h4>Job By Category</h4>
                      <ul>
                        <li><a href="#" onClick={(e) => {e.preventDefault(); handleMegaMenuClick('category', 'IT');}}>IT / Software</a></li>
                        <li><a href="#" onClick={(e) => {e.preventDefault(); handleMegaMenuClick('category', 'Core Technical');}}>Core Technical</a></li>
                        <li><a href="#" onClick={(e) => {e.preventDefault(); handleMegaMenuClick('category', 'MBA');}}>MBA Jobs</a></li>
                        <li><a href="#" onClick={(e) => {e.preventDefault(); handleMegaMenuClick('category', 'Internship');}}>Internship Jobs</a></li>
                        <li><a href="#" onClick={(e) => {e.preventDefault(); handleMegaMenuClick('category', 'Diploma');}}>Diploma Jobs</a></li>
                        <li><a href="#" onClick={(e) => {e.preventDefault(); handleMegaMenuClick('category', 'Research');}}>Research</a></li>
                        <li><a href="#" onClick={(e) => {e.preventDefault(); handleMegaMenuClick('category', 'Part Time');}}>Part Time Jobs</a></li>
                        <li><a href="#" onClick={(e) => {e.preventDefault(); handleMegaMenuClick('category', 'Tech Support');}}>Tech Support</a></li>
                      </ul>
                    </div>
                    <div className="mega-col">
                      <h4>Jobs by Qualifications</h4>
                      <ul>
                        <li><a href="#" onClick={(e) => {e.preventDefault(); handleMegaMenuClick('qualification', 'BE/BTech');}}>BE / B.Tech</a></li>
                        <li><a href="#" onClick={(e) => {e.preventDefault(); handleMegaMenuClick('qualification', 'MCA');}}>MCA</a></li>
                        <li><a href="#" onClick={(e) => {e.preventDefault(); handleMegaMenuClick('qualification', 'MBA/PGDM');}}>MBA / PGDM</a></li>
                        <li><a href="#" onClick={(e) => {e.preventDefault(); handleMegaMenuClick('qualification', 'ME/MTech');}}>ME / M.Tech</a></li>
                        <li><a href="#" onClick={(e) => {e.preventDefault(); handleMegaMenuClick('qualification', 'B.Com');}}>B.Com Jobs</a></li>
                        <li><a href="#" onClick={(e) => {e.preventDefault(); handleMegaMenuClick('qualification', 'BBA/BBM');}}>BBA / BBM Jobs</a></li>
                        <li><a href="#" onClick={(e) => {e.preventDefault(); handleMegaMenuClick('qualification', 'Diploma');}}>Diploma Jobs</a></li>
                      </ul>
                    </div>
                    <div className="mega-col">
                      <h4>Job By City</h4>
                      <ul className="cols-2">
                        <li><a href="#" onClick={(e) => {e.preventDefault(); handleMegaMenuClick('city', 'Anywhere in India');}}>Anywhere in India</a></li>
                        <li><a href="#" onClick={(e) => {e.preventDefault(); handleMegaMenuClick('city', 'Ahmedabad');}}>Ahmedabad</a></li>
                        <li><a href="#" onClick={(e) => {e.preventDefault(); handleMegaMenuClick('city', 'Bangalore');}}>Bangalore</a></li>
                        <li><a href="#" onClick={(e) => {e.preventDefault(); handleMegaMenuClick('city', 'Chennai');}}>Chennai</a></li>
                        <li><a href="#" onClick={(e) => {e.preventDefault(); handleMegaMenuClick('city', 'Delhi / NCR');}}>Delhi / NCR</a></li>
                        <li><a href="#" onClick={(e) => {e.preventDefault(); handleMegaMenuClick('city', 'Hyderabad');}}>Hyderabad</a></li>
                        <li><a href="#" onClick={(e) => {e.preventDefault(); handleMegaMenuClick('city', 'Kolkata');}}>Kolkata</a></li>
                        <li><a href="#" onClick={(e) => {e.preventDefault(); handleMegaMenuClick('city', 'Mumbai');}}>Mumbai</a></li>
                        <li><a href="#" onClick={(e) => {e.preventDefault(); handleMegaMenuClick('city', 'Pune');}}>Pune</a></li>
                        <li><a href="#" onClick={(e) => {e.preventDefault(); handleMegaMenuClick('city', 'Gurgaon');}}>Gurgaon</a></li>
                        <li><a href="#" onClick={(e) => {e.preventDefault(); handleMegaMenuClick('city', 'Jaipur');}}>Jaipur</a></li>
                        <li><a href="#" onClick={(e) => {e.preventDefault(); handleMegaMenuClick('city', 'Mangalore');}}>Mangalore</a></li>
                        <li><a href="#" onClick={(e) => {e.preventDefault(); handleMegaMenuClick('city', 'Mysore');}}>Mysore</a></li>
                        <li><a href="#" onClick={(e) => {e.preventDefault(); handleMegaMenuClick('city', 'Other Cities');}}>Other Cities…</a></li>
                      </ul>
                    </div>
                  </div>
                </div>
              </span>
              <NavLink to="/profile">Profile</NavLink>
              <NavLink to="/employer">Employer</NavLink>
              <NavLink to="/admin">Admin</NavLink>
              <NavLink to="/points">Points & Levels</NavLink>
              <NavLink to="/leaderboard">Leaderboard</NavLink>
            </nav>
            <div className="actions">
              <NavLink to="/login" className="btn btn-ghost">Login</NavLink>
              <NavLink to="/signup" className="btn btn-primary">Sign up</NavLink>
              <span className="more-wrap">
                <button className="btn more" aria-haspopup="menu" aria-expanded="false">•••</button>
                <div className="more-menu" role="menu">
                  <a href="#" role="menuitem">Courses <span className="chev">›</span></a>
                  <a href="/jobs" role="menuitem">Latest Jobs</a>
                  <a href="/jobs" role="menuitem">Walkin Jobs</a>
                  <hr />
                  <NavLink to="/about" role="menuitem">About Us</NavLink>
                  <NavLink to="/contact" role="menuitem">Contact Us</NavLink>
                </div>
              </span>
            </div>
          </div>
        </header>
        <section className="search-section">
          <div className="searchbar-container">
            <div className="searchbar">
              <form onSubmit={(e)=>{e.preventDefault(); const q=e.currentTarget.elements.q.value; window.location.href = `/jobs?q=${encodeURIComponent(q)}`;}}>
                <input name="q" placeholder="Search Jobs Here" />
                <button className="btn btn-primary" type="submit">Q</button>
              </form>
            </div>
          </div>
        </section>
        <main className="container">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/jobs" element={<RequireAuth><Jobs /></RequireAuth>} />
            <Route path="/applications" element={<RequireAuth><Applications /></RequireAuth>} />
            <Route path="/profile" element={<RequireAuth><Profile /></RequireAuth>} />
            <Route path="/employer" element={<RequireAuth><Employer /></RequireAuth>} />
            <Route path="/admin" element={<RequireAuth><Admin /></RequireAuth>} />
            <Route path="/login" element={<Login />} />
            <Route path="/signup" element={<Signup />} />
            <Route path="/points" element={<RequireAuth><PointsSystem /></RequireAuth>} />
            <Route path="/leaderboard" element={<RequireAuth><Leaderboard /></RequireAuth>} />
            <Route path="/about" element={<AboutUs />} />
            <Route path="/contact" element={<ContactUs />} />
          </Routes>
        </main>
      </>
    );
}

export default function App() {
  return (
    <BrowserRouter>
      <Navigation />
    </BrowserRouter>
  );
}

