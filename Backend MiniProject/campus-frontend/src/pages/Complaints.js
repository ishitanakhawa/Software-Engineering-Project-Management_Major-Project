import { useEffect, useState } from "react";
import API from "../api/axios";
import Navbar from "../components/Navbar";
import "./Complaints.css";

function Complaints() {
  const role = localStorage.getItem("role");
  const isAdmin = role === "admin" || role === "hod";

  const [complaints, setComplaints] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [form, setForm] = useState({ title: "", description: "" });
  const [formMsg, setFormMsg] = useState({ text: "", type: "" });
  const [submitting, setSubmitting] = useState(false);

  const fetchComplaints = async () => {
    setLoading(true);
    try {
      // admins see all, everyone else sees only their own
      const endpoint = isAdmin ? "/complaints" : "/complaints/my";
      const res = await API.get(endpoint);
      setComplaints(res.data);
    } catch (err) {
      setError("Could not load complaints.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchComplaints(); }, []); // eslint-disable-line

  const handleFormChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setFormMsg({ text: "", type: "" });
    try {
      await API.post("/complaints", form);
      setFormMsg({ text: "Complaint submitted!", type: "success" });
      setForm({ title: "", description: "" });
      fetchComplaints();
    } catch (err) {
      setFormMsg({ text: err.response?.data?.message || "Failed to submit.", type: "error" });
    } finally {
      setSubmitting(false);
    }
  };

  const handleStatusChange = async (id, status) => {
    try {
      await API.put(`/complaints/${id}/status`, { status });
      setComplaints(prev => prev.map(c => c._id === id ? { ...c, status } : c));
    } catch {
      alert("Could not update status.");
    }
  };

  const statusStyle = {
    pending:     { bg: "#fff7ed", color: "#f59e0b" },
    "in-progress": { bg: "#eff4ff", color: "#2563eb" },
    resolved:    { bg: "#f0fdf4", color: "#16a34a" },
  };

  return (
    <div className="page-layout">
      <Navbar />
      <main className="page-content">
        <div className="page-header">
          <h1 className="page-title">Complaints</h1>
          <p className="page-subtitle">{isAdmin ? "All complaints from users" : "Your submitted complaints"}</p>
        </div>

        <div className="complaints-grid">
          {/* submit form — everyone can complain */}
          <div className="card">
            <h2 className="card-title">Submit Complaint</h2>
            {formMsg.text && <p className={formMsg.type === "success" ? "success-msg" : "error-msg"}>{formMsg.text}</p>}
            <form onSubmit={handleSubmit} className="complaint-form">
              <div className="form-group">
                <label>Title</label>
                <input type="text" name="title" value={form.title} onChange={handleFormChange} placeholder="Short summary" required />
              </div>
              <div className="form-group">
                <label>Description</label>
                <textarea name="description" value={form.description} onChange={handleFormChange} rows={5} placeholder="Describe your complaint..." required />
              </div>
              <button type="submit" className="submit-btn" disabled={submitting}>
                {submitting ? "Submitting..." : "Submit Complaint"}
              </button>
            </form>
          </div>

          {/* list */}
          <div className="card">
            <h2 className="card-title">{isAdmin ? "All Complaints" : "My Complaints"}</h2>
            {error && <p className="error-msg">{error}</p>}
            {loading ? <p className="loading-msg">Loading...</p> : complaints.length === 0 ? (
              <p className="loading-msg">No complaints found.</p>
            ) : (
              <ul className="complaints-list">
                {complaints.map(c => {
                  const s = statusStyle[c.status] || statusStyle.pending;
                  return (
                    <li key={c._id} className="complaint-item">
                      <div className="complaint-header">
                        <div>
                          <h3 className="complaint-title">{c.title}</h3>
                          <span className="complaint-meta">
                            By {c.submittedBy?.name || "Unknown"} · {new Date(c.createdAt).toLocaleDateString("en-IN", { day: "numeric", month: "short" })}
                          </span>
                        </div>
                        <span className="status-pill" style={{ background: s.bg, color: s.color }}>
                          {c.status}
                        </span>
                      </div>
                      <p className="complaint-desc">{c.description}</p>

                      {/* admin can update status */}
                      {isAdmin && c.status !== "resolved" && (
                        <div className="status-actions">
                          {c.status === "pending" && (
                            <button className="status-btn blue" onClick={() => handleStatusChange(c._id, "in-progress")}>
                              Mark In-Progress
                            </button>
                          )}
                          <button className="status-btn green" onClick={() => handleStatusChange(c._id, "resolved")}>
                            Mark Resolved
                          </button>
                        </div>
                      )}
                    </li>
                  );
                })}
              </ul>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}

export default Complaints;
