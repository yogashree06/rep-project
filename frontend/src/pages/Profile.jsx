import React, { useMemo, useState } from "react";

const API_BASE = import.meta.env.VITE_API_BASE || "http://localhost:5000";

const MAX_PHOTO_KB = 100;

export default function Profile() {
  const [step, setStep] = useState(1);
  const [touched, setTouched] = useState({});
  const [saving, setSaving] = useState(false);
  const [toast, setToast] = useState("");

  const [form, setForm] = useState({
    personal: {
      fullName: "",
      email: "",
      contact: "",
      city: "",
      photo: null, // File
      signature: null // File
    },
    documents: {
      resumePdf: null, // File
      certificates: [] // File[]
    },
    interests: {
      field: "",
      why: "",
      preference: "internship" // internship | job | part-time | full-time
    }
  });

  const [previews, setPreviews] = useState({
    photoUrl: "",
    signatureUrl: ""
  });

  const setField = (path, value) => {
    const [scope, key] = path.split(".");
    setForm(prev => ({ ...prev, [scope]: { ...prev[scope], [key]: value } }));
  };

  const errors = useMemo(() => {
    const e = { personal: {}, documents: {}, interests: {} };
    // Step 1 validations
    if (!form.personal.fullName) e.personal.fullName = "Required";
    if (!form.personal.email || !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(form.personal.email)) e.personal.email = "Valid email required";
    if (!form.personal.contact || form.personal.contact.length < 10) e.personal.contact = "Valid contact required";
    if (!form.documents.resumePdf) e.documents.resumePdf = "Resume PDF required";
    if (form.personal.photo && form.personal.photo.size / 1024 > MAX_PHOTO_KB) e.personal.photo = `Max ${MAX_PHOTO_KB}KB`;
    if (form.personal.signature && form.personal.signature.size / 1024 > MAX_PHOTO_KB) e.personal.signature = `Max ${MAX_PHOTO_KB}KB`;
    // Step 3 validations
    if (!form.interests.field) e.interests.field = "Required";
    if (!form.interests.why) e.interests.why = "Tell us why";
    return e;
  }, [form]);

  const stepHasErrors = (n) => {
    if (n === 1) return !!(errors.personal.fullName || errors.personal.email || errors.personal.contact || errors.personal.photo || errors.personal.signature || errors.documents.resumePdf);
    if (n === 2) return false; // extracurricular currently optional
    if (n === 3) return !!(errors.interests.field || errors.interests.why);
    return false;
  };

  const handleNext = () => {
    const nextTouched = { ...touched };
    if (step === 1) Object.assign(nextTouched, { fullName: true, email: true, contact: true, photo: true, signature: true, resumePdf: true });
    if (step === 3) Object.assign(nextTouched, { field: true, why: true });
    setTouched(nextTouched);
    if (!stepHasErrors(step)) setStep(step + 1);
  };

  const handleBack = () => setStep(step - 1);

  const onFile = (path, acceptTypes, maxKb, multiple = false) => (e) => {
    const files = Array.from(e.target.files || []);
    const valid = files.filter(f => (acceptTypes.length ? acceptTypes.includes(f.type) : true) && (!maxKb || f.size / 1024 <= maxKb));
    if (!multiple) {
      setField(path, valid[0] || null);
    } else {
      setForm(prev => ({ ...prev, documents: { ...prev.documents, certificates: valid } }));
    }
    if (path === "personal.photo") setPreviews(p => ({ ...p, photoUrl: valid[0] ? URL.createObjectURL(valid[0]) : "" }));
    if (path === "personal.signature") setPreviews(p => ({ ...p, signatureUrl: valid[0] ? URL.createObjectURL(valid[0]) : "" }));
  };

  const submit = async () => {
    const nextTouched = { ...touched, field: true, why: true };
    setTouched(nextTouched);
    if (stepHasErrors(3)) return;
    setSaving(true);

    const fd = new FormData();
    fd.append("fullName", form.personal.fullName);
    fd.append("email", form.personal.email);
    fd.append("contact", form.personal.contact);
    fd.append("city", form.personal.city);
    if (form.personal.photo) fd.append("photo", form.personal.photo);
    if (form.personal.signature) fd.append("signature", form.personal.signature);
    if (form.documents.resumePdf) fd.append("resumePdf", form.documents.resumePdf);
    (form.documents.certificates || []).forEach(f => fd.append("certificates", f));
    fd.append("achievements", form.documents.achievements || "");
    fd.append("field", form.interests.field);
    fd.append("why", form.interests.why);
    fd.append("preference", form.interests.preference);

    try {
      const r = await fetch(`${API_BASE}/api/profiles/1`, { method: "PUT", body: fd });
      const d = await r.json();
      setSaving(false);
      if (r.ok) {
        setToast("Your profile has been updated successfully");
        setStep(1);
        setTimeout(() => setToast(""), 2500);
        setSummary(d.profile);
      } else {
        setToast(d?.message || "Failed to save");
      }
    } catch {
      setSaving(false);
      setToast("Network error");
    }
  };

  const [summary, setSummary] = useState(null);

  return (
    <div className="profile-page">
      <div className="wizard">
        <div className="wizard-head">
          <h2>Profile</h2>
          <div className="steps">
            <span className={step >= 1 ? "active" : ""}>1</span>
            <span className={step >= 2 ? "active" : ""}>2</span>
            <span className={step >= 3 ? "active" : ""}>3</span>
          </div>
        </div>

        {step === 1 && (
          <section className="card purple">
            <h3>Personal Information</h3>
            <div className="grid2">
              <div className="field">
                <label>Name</label>
                <input value={form.personal.fullName} onChange={e => setField("personal.fullName", e.target.value)} onBlur={() => setTouched(t => ({ ...t, fullName: true }))} />
                {touched.fullName && errors.personal.fullName && <p className="err">{errors.personal.fullName}</p>}
              </div>
              <div className="field">
                <label>Email</label>
                <input type="email" value={form.personal.email} onChange={e => setField("personal.email", e.target.value)} onBlur={() => setTouched(t => ({ ...t, email: true }))} />
                {touched.email && errors.personal.email && <p className="err">{errors.personal.email}</p>}
              </div>
              <div className="field">
                <label>Contact</label>
                <input value={form.personal.contact} onChange={e => setField("personal.contact", e.target.value)} onBlur={() => setTouched(t => ({ ...t, contact: true }))} />
                {touched.contact && errors.personal.contact && <p className="err">{errors.personal.contact}</p>}
              </div>
              <div className="field">
                <label>City</label>
                <input value={form.personal.city} onChange={e => setField("personal.city", e.target.value)} />
              </div>
              <div className="field">
                <label>Resume (PDF)</label>
                <input type="file" accept="application/pdf" onChange={onFile("documents.resumePdf", ["application/pdf"], undefined)} onBlur={() => setTouched(t => ({ ...t, resumePdf: true }))} />
                {touched.resumePdf && errors.documents.resumePdf && <p className="err">{errors.documents.resumePdf}</p>}
              </div>
              <div className="field">
                <label>Photo (JPEG ≤ {MAX_PHOTO_KB}KB)</label>
                <input type="file" accept="image/jpeg" onChange={onFile("personal.photo", ["image/jpeg"], MAX_PHOTO_KB)} onBlur={() => setTouched(t => ({ ...t, photo: true }))} />
                {previews.photoUrl && <img className="preview" src={previews.photoUrl} alt="photo" />}
                {touched.photo && errors.personal.photo && <p className="err">{errors.personal.photo}</p>}
              </div>
              <div className="field">
                <label>Signature (JPEG ≤ {MAX_PHOTO_KB}KB)</label>
                <input type="file" accept="image/jpeg" onChange={onFile("personal.signature", ["image/jpeg"], MAX_PHOTO_KB)} onBlur={() => setTouched(t => ({ ...t, signature: true }))} />
                {previews.signatureUrl && <img className="preview" src={previews.signatureUrl} alt="signature" />}
                {touched.signature && errors.personal.signature && <p className="err">{errors.personal.signature}</p>}
              </div>
            </div>
            <div className="actions-row">
              <button className="btn btn-primary" onClick={handleNext}>Next</button>
            </div>
          </section>
        )}

        {step === 2 && (
          <section className="card purple">
            <h3>Extra Curricular & Certifications</h3>
            <div className="grid2">
              <div className="field">
                <label>Upload Certificates (PDF/JPEG)</label>
                <input type="file" accept="application/pdf,image/jpeg" multiple onChange={onFile("documents.certificates", ["application/pdf", "image/jpeg"], undefined, true)} />
                {form.documents.certificates?.length ? <p className="hint">{form.documents.certificates.length} file(s) selected</p> : <p className="hint">Optional</p>}
              </div>
              <div className="field">
                <label>Achievements</label>
                <textarea rows={4} placeholder="Clubs, hackathons, volunteering..." onChange={e => setField("documents.achievements", e.target.value)} />
              </div>
            </div>
            <div className="actions-row">
              <button className="btn" onClick={handleBack}>Back</button>
              <button className="btn btn-primary" onClick={handleNext}>Next</button>
            </div>
          </section>
        )}

        {step === 3 && (
          <section className="card purple">
            <h3>Your Interests</h3>
            <div className="grid2">
              <div className="field">
                <label>Field of Interest</label>
                <input value={form.interests.field} onChange={e => setField("interests.field", e.target.value)} onBlur={() => setTouched(t => ({ ...t, field: true }))} />
                {touched.field && errors.interests.field && <p className="err">{errors.interests.field}</p>}
              </div>
              <div className="field">
                <label>Why are you interested?</label>
                <textarea rows={4} value={form.interests.why} onChange={e => setField("interests.why", e.target.value)} onBlur={() => setTouched(t => ({ ...t, why: true }))} />
                {touched.why && errors.interests.why && <p className="err">{errors.interests.why}</p>}
              </div>
              <div className="field">
                <label>Preference</label>
                <div className="choices">
                  {[["internship","Internship"],["job","Job"],["part-time","Part time"],["full-time","Full time"]].map(([val,label]) => (
                    <label key={val} className={form.interests.preference===val?"choice active":"choice"}>
                      <input type="radio" name="pref" value={val} checked={form.interests.preference===val} onChange={() => setField("interests.preference", val)} />
                      {label}
                    </label>
                  ))}
                </div>
              </div>
            </div>
            <div className="actions-row">
              <button className="btn" onClick={handleBack}>Back</button>
              <button className="btn btn-success" disabled={saving} onClick={submit}>{saving?"Saving...":"Submit"}</button>
            </div>
          </section>
        )}

        {summary && (
          <section className="card" style={{ marginTop: 12 }}>
            <h3>Profile Summary</h3>
            <div className="grid2">
              <div>
                <strong>Name:</strong> {summary.personal?.fullName || ""}<br/>
                <strong>Email:</strong> {summary.personal?.email || ""}<br/>
                <strong>Contact:</strong> {summary.personal?.contact || ""}<br/>
                <strong>City:</strong> {summary.personal?.city || ""}
              </div>
              <div>
                {summary.personal?.photoUrl && <img className="preview" src={`${API_BASE}${summary.personal.photoUrl}`} alt="photo" />}
                {summary.personal?.signatureUrl && <img className="preview" src={`${API_BASE}${summary.personal.signatureUrl}`} alt="signature" />}
              </div>
            </div>
            <div style={{ marginTop: 8 }}>
              <strong>Resume:</strong> {summary.documents?.resumeUrl ? <a href={`${API_BASE}${summary.documents.resumeUrl}`} target="_blank" rel="noreferrer">View PDF</a> : "-"}
            </div>
            <div style={{ marginTop: 8 }}>
              <strong>Certificates:</strong>
              <ul>
                {(summary.documents?.certificateUrls || []).map((u, i) => (
                  <li key={i}><a href={`${API_BASE}${u}`} target="_blank" rel="noreferrer">Certificate {i+1}</a></li>
                ))}
              </ul>
            </div>
            <div style={{ marginTop: 8 }}>
              <strong>Interests:</strong> {summary.interests?.field} • {summary.interests?.preference}
              <p style={{ margin: 0 }}>{summary.interests?.why}</p>
            </div>
          </section>
        )}

        {toast && <div className="toast success">{toast}</div>}
      </div>
    </div>
  );
}

