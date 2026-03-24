import React, { useState } from "react";
import "./Login.css";

const RAW_BASE = import.meta.env.VITE_API_BASE || "http://localhost:5000";
const API_BASE = (RAW_BASE || "").replace(/\/$/, "");

export default function Signup(){
  const [firstName,setFirstName] = useState("");
  const [lastName,setLastName] = useState("");
  const [email,setEmail] = useState("");
  const [birthDate,setBirthDate] = useState("");
  const [phone,setPhone] = useState("");
  const [password,setPassword] = useState("");
  const [confirm,setConfirm] = useState("");
  const [error,setError] = useState("");
  const [loading,setLoading] = useState(false);
  const [fieldErrors, setFieldErrors] = useState({});

  function normalizeDate(input){
    if(!input) return "";
    const digits = String(input).replace(/[^0-9]/g, "");
    // Accept ddmmyyyy or yyyymmdd
    if(digits.length === 8){
      // if starts with year
      if(digits.slice(0,4) > '1900'){
        const y = digits.slice(0,4), m = digits.slice(4,6), d = digits.slice(6,8);
        return `${y}-${m}-${d}`;
      }
      // assume ddmmyyyy
      const d = digits.slice(0,2), m = digits.slice(2,4), y = digits.slice(4,8);
      return `${y}-${m}-${d}`;
    }
    return input;
  }

  function validate(){
    const errs = {};
    if(!firstName.trim()) errs.firstName = "Required";
    if(!lastName.trim()) errs.lastName = "Required";
    if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) errs.email = "Invalid email";
    const nd = normalizeDate(birthDate);
    if(!/^\d{4}-\d{2}-\d{2}$/.test(nd)) errs.birthDate = "Use YYYY-MM-DD";
    const ph = phone.replace(/\D/g, "");
    if(ph.length < 7) errs.phone = "Invalid phone";
    if(password.length < 6) errs.password = "Min 6 chars";
    if(password !== confirm) errs.confirm = "Passwords do not match";
    setFieldErrors(errs);
    return { ok: Object.keys(errs).length === 0, normalized: { birthDate: nd, phone: ph } };
  }

  const submit = async (e)=>{
    e.preventDefault();
    setLoading(true); setError("");
    try{
      const { ok, normalized } = validate();
      if(!ok) throw new Error("All required fields must be provided.");
      const name = `${firstName.trim()} ${lastName.trim()}`.trim();
      const url = `${API_BASE}/api/auth/register`;
      const r = await fetch(url,{
        method:"POST",
        headers:{"Content-Type":"application/json"},
        body:JSON.stringify({ name, firstName:firstName.trim(), lastName:lastName.trim(), email, password, birthDate: normalized.birthDate, phone: normalized.phone })
      });
      const text = await r.text();
      let d;
      try { d = JSON.parse(text); } catch { throw new Error(`Unexpected response from ${url} (status ${r.status}): ${text.slice(0,120)}...`); }
      if(!r.ok) throw new Error(d?.message || "Signup failed");
      window.location.href = "/login?next=/jobs";
    }catch(err){ setError(err.message || "Error"); }
    finally{ setLoading(false); }
  };

  return (
    <div className="login-wrap">
      <div className="login-card">
        <div className="login-left">
          <div className="brand">Job Hunt</div>
          <div className="welcome">Create your account</div>
          <form onSubmit={submit} className="form-grid">
            <div style={{display:'grid',gridTemplateColumns:'1fr 1fr',gap:10}}>
              <input placeholder="First name" value={firstName} onChange={e=>setFirstName(e.target.value)} required />
              <input placeholder="Last name" value={lastName} onChange={e=>setLastName(e.target.value)} required />
            </div>
            <input type="email" placeholder="Email" value={email} onChange={e=>setEmail(e.target.value)} required />
            <div style={{display:'grid',gridTemplateColumns:'1fr 1fr',gap:10}}>
              <input type="date" placeholder="Birth date" value={birthDate} onChange={e=>setBirthDate(e.target.value)} required />
              <input type="tel" placeholder="Phone number" value={phone} onChange={e=>setPhone(e.target.value)} required />
            </div>
            <input type="password" placeholder="Password" value={password} onChange={e=>setPassword(e.target.value)} required />
            <input type="password" placeholder="Confirm password" value={confirm} onChange={e=>setConfirm(e.target.value)} required />
            <div className="buttons">
              <button className="primary" type="submit" disabled={loading}>{loading?"Creating...":"Sign up"}</button>
              <a className="ghost btn" href="/login" role="button">Back to Login</a>
            </div>
            {Object.values(fieldErrors).length>0 && (
              <div className="error">{Object.entries(fieldErrors).map(([k,v])=>`${k}: ${v}`).join(" • ")}</div>
            )}
            {error && <div className="error">{error}</div>}
          </form>
        </div>
        <div className="login-right">
          <div className="panel">
            <h3>Join Job Hunt</h3>
            <p>Build your fresher profile, get alerts, and access exclusive drives.</p>
            <div className="play">▶</div>
          </div>
        </div>
      </div>
    </div>
  );
}

