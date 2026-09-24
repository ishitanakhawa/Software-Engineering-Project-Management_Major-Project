import { useEffect, useState } from "react";
import API from "../api/axios";
import Navbar from "../components/Navbar";
import "./Notices.css";

function Notices() {
  const role = localStorage.getItem("role");
  const canPost = role === "admin" || role === "faculty" || role === "hod";

  const [notices, setNotices] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [form, setForm] = useState({ title: "", description: "", audience: "all" });
  const [formMsg, setFormMsg] = useState({ text: "", type: "" });
  const [submitting, setSubmitting] = useState(false);

  const fetchNotices = async () => {
    setLoading(true);
    try {
      const res = await API.get("/notices");
      setNotices(res.data);
    } catch (err) {
      setError("Could not load notices.");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchNotices(); }, []);

  const handleFormChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleCreateNotice = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setFormMsg({ text: "", type: "" });
    try {
      await API.post("/notices", form);
      setFormMsg({ text: "Notice posted!", type: "success" });
      setForm({ title: "", description: "", audience: "all" });
      fetchNotices();
    } catch (err) {
      setFormMsg({
        text: err.response?.data?.message || "Failed to post notice.",
        type: "error",
      });
    } finally {
      setSubmitting(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this notice?")) return;
    try {
      await API.delete(`/notices/${id}`);
      setNotices((prev) => prev.filter((n) => n._id !== id));
    } catch {
      alert("Could not delete notice.");
    }
  };

  const formatDate = (str) =>
    new Date(str).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" });

  const audienceClass = (a) => {
    if (a === "students") return "audience-pill audience-students";
    if (a === "faculty")  return "audience-pill audience-faculty";
    return "audience-pill audience-all";
  };

  return (
    <div className="page-layout">
      <Navbar />
      <main className="page-content">
        <div className="page-header">
          <h1 className="page-title">Notices</h1>
          <p className="page-subtitle">Announcements and updates for the campus</p>
        </div>

        <div className="notices-grid">
          {/* create form */}
          {canPost && (
            <div className="card">
              <h2 className="card-title">Post a Notice</h2>

              {formMsg.text && (
                <p className={formMsg.type === "success" ? "success-msg" : "error-msg"}>
                  {formMsg.text}
                </p>
              )}

              <form onSubmit={handleCreateNotice} className="notice-form">
                <div className="form-group">
                  <label>Title</label>
                  <input
                    type="text"
                    name="title"
                    placeholder="Notice title"
                    value={form.title}
                    onChange={handleFormChange}
                    required
                  />
                </div>

                <div className="form-group">
                  <label>Audience</label>
                  <select name="audience" value={form.audience} onChange={handleFormChange}>
                    <option value="all">Everyone</option>
                    <option value="students">Students only</option>
                    <option value="faculty">Faculty only</option>
                  </select>
                </div>

                <div className="form-group">
                  <label>Description</label>
                  <textarea
                    name="description"
                    placeholder="Write the notice details..."
                    value={form.description}
                    onChange={handleFormChange}
                    rows={5}
                    required
                  />
                </div>

                <button type="submit" className="submit-btn" disabled={submitting}>
                  {submitting ? "Posting..." : "Post Notice"}
                </button>
              </form>
            </div>
          )}

          {/* list */}
          <div className="card">
            <h2 className="card-title">All Notices</h2>

            {error && <p className="error-msg">{error}</p>}

            {loading ? (
              <p className="loading-msg">Loading notices...</p>
            ) : notices.length === 0 ? (
              <p className="loading-msg">No notices yet.</p>
            ) : (
              <ul className="notices-list">
                {notices.map((notice) => (
                  <li key={notice._id} className="notice-item">
                    <div className="notice-header">
                      <div>
                        <div className="notice-title-row">
                          <h3 className="notice-title">{notice.title}</h3>
                          <span className={audienceClass(notice.audience)}>
                            {notice.audience}
                          </span>
                        </div>
                        <span className="notice-meta">
                          {notice.postedBy?.name || "Unknown"} · {formatDate(notice.createdAt)}
                        </span>
                      </div>
                      {canPost && (
                        <button className="delete-btn" onClick={() => handleDelete(notice._id)}>
                          Delete
                        </button>
                      )}
                    </div>
                    <p className="notice-desc">{notice.description}</p>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}

export default Notices;
