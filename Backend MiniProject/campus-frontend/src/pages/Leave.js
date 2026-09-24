import { useEffect, useState } from "react";
import API from "../api/axios";
import Navbar from "../components/Navbar";
import "./Leave.css";

function Leave() {
  const role = localStorage.getItem("role");
  const isAdmin = role === "admin" || role === "hod";

  const [leaves, setLeaves] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [form, setForm] = useState({ reason: "", fromDate: "", toDate: "" });
  const [formMsg, setFormMsg] = useState({ text: "", type: "" });
  const [submitting, setSubmitting] = useState(false);

  const fetchLeaves = async () => {
    setLoading(true);
    try {
      const endpoint = isAdmin ? "/leave" : "/leave/my";
      const res = await API.get(endpoint);
      setLeaves(res.data);
    } catch (err) {
      setError("Could not load leave requests.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchLeaves(); }, []); // eslint-disable-line

  const handleFormChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleApply = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setFormMsg({ text: "", type: "" });
    try {
      await API.post("/leave", form);
      setFormMsg({ text: "Leave request submitted!", type: "success" });
      setForm({ reason: "", fromDate: "", toDate: "" });
      fetchLeaves();
    } catch (err) {
      setFormMsg({ text: err.response?.data?.message || "Failed to submit.", type: "error" });
    } finally {
      setSubmitting(false);
    }
  };

  const handleStatusChange = async (id, status) => {
    try {
      await API.put(`/leave/${id}/status`, { status });
      setLeaves(prev => prev.map(l => l._id === id ? { ...l, status } : l));
    } catch {
      alert("Could not update status.");
    }
  };

  const statusStyle = {
    pending:  { bg: "#fff7ed", color: "#f59e0b" },
    approved: { bg: "#f0fdf4", color: "#16a34a" },
    rejected: { bg: "#fef2f2", color: "#ef4444" },
  };

  const formatDate = (str) => new Date(str).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" });

  return (
    <div className="page-layout">
      <Navbar />
      <main className="page-content">
        <div className="page-header">
          <h1 className="page-title">Leave Requests</h1>
          <p className="page-subtitle">{isAdmin ? "Manage all leave applications" : "Apply for and track your leaves"}</p>
        </div>

        <div className="leave-grid">
          {/* apply form — everyone */}
          <div className="card">
            <h2 className="card-title">Apply for Leave</h2>
            {formMsg.text && <p className={formMsg.type === "success" ? "success-msg" : "error-msg"}>{formMsg.text}</p>}
            <form onSubmit={handleApply} className="leave-form">
              <div className="form-group">
                <label>From Date</label>
                <input type="date" name="fromDate" value={form.fromDate} onChange={handleFormChange} required />
              </div>
              <div className="form-group">
                <label>To Date</label>
                <input type="date" name="toDate" value={form.toDate} onChange={handleFormChange} required />
              </div>
              <div className="form-group">
                <label>Reason</label>
                <textarea name="reason" value={form.reason} onChange={handleFormChange} rows={4} placeholder="Reason for leave..." required />
              </div>
              <button type="submit" className="submit-btn" disabled={submitting}>
                {submitting ? "Submitting..." : "Apply Leave"}
              </button>
            </form>
          </div>

          {/* list */}
          <div className="card">
            <h2 className="card-title">{isAdmin ? "All Leave Requests" : "My Leave Requests"}</h2>
            {error && <p className="error-msg">{error}</p>}
            {loading ? <p className="loading-msg">Loading...</p> : leaves.length === 0 ? (
              <p className="loading-msg">No leave requests found.</p>
            ) : (
              <ul className="leave-list">
                {leaves.map(l => {
                  const s = statusStyle[l.status] || statusStyle.pending;
                  return (
                    <li key={l._id} className="leave-item">
                      <div className="leave-header">
                        <div>
                          <h3 className="leave-title">{formatDate(l.fromDate)} → {formatDate(l.toDate)}</h3>
                          <span className="leave-meta">Applied by {l.appliedBy?.name || "—"}</span>
                        </div>
                        <span className="status-pill" style={{ background: s.bg, color: s.color }}>{l.status}</span>
                      </div>
                      <p className="leave-reason">{l.reason}</p>

                      {isAdmin && l.status === "pending" && (
                        <div className="status-actions">
                          <button className="status-btn green" onClick={() => handleStatusChange(l._id, "approved")}>Approve</button>
                          <button className="status-btn red"   onClick={() => handleStatusChange(l._id, "rejected")}>Reject</button>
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

export default Leave;
