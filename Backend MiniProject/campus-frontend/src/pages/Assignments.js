import { useEffect, useState } from "react";
import API from "../api/axios";
import Navbar from "../components/Navbar";
import "./Assignments.css";

function Assignments() {
  const role = localStorage.getItem("role");
  const canPost = role === "admin" || role === "faculty" || role === "hod";

  const [assignments, setAssignments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [courses, setCourses] = useState([]);
  const [form, setForm] = useState({ title: "", description: "", course: "", dueDate: "" });
  const [formMsg, setFormMsg] = useState({ text: "", type: "" });
  const [submitting, setSubmitting] = useState(false);

  const fetchAssignments = async () => {
    setLoading(true);
    try {
      const res = await API.get("/assignments");
      setAssignments(res.data);
    } catch (err) {
      setError("Could not load assignments.");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAssignments();
    if (canPost) {
      API.get("/courses").then(res => setCourses(res.data)).catch(() => {});
    }
  }, [canPost]);

  const handleFormChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleCreate = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setFormMsg({ text: "", type: "" });
    try {
      await API.post("/assignments", form);
      setFormMsg({ text: "Assignment posted!", type: "success" });
      setForm({ title: "", description: "", course: "", dueDate: "" });
      fetchAssignments();
    } catch (err) {
      setFormMsg({ text: err.response?.data?.message || "Failed to post.", type: "error" });
    } finally {
      setSubmitting(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this assignment?")) return;
    try {
      await API.delete(`/assignments/${id}`);
      setAssignments((prev) => prev.filter((a) => a._id !== id));
    } catch {
      alert("Could not delete.");
    }
  };

  const formatDate = (str) => new Date(str).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" });

  return (
    <div className="page-layout">
      <Navbar />
      <main className="page-content">
        <div className="page-header">
          <h1 className="page-title">Assignments</h1>
          <p className="page-subtitle">View and manage course assignments</p>
        </div>

        <div className="assignments-grid">
          {canPost && (
            <div className="card">
              <h2 className="card-title">Post Assignment</h2>
              {formMsg.text && (
                <p className={formMsg.type === "success" ? "success-msg" : "error-msg"}>{formMsg.text}</p>
              )}
              <form onSubmit={handleCreate} className="assignment-form">
                <div className="form-group">
                  <label>Title</label>
                  <input type="text" name="title" value={form.title} onChange={handleFormChange} required />
                </div>
                <div className="form-group">
                  <label>Course</label>
                  <select name="course" value={form.course} onChange={handleFormChange} required>
                    <option value="">— Select Course —</option>
                    {courses.map(c => <option key={c._id} value={c._id}>{c.courseName} ({c.courseCode})</option>)}
                  </select>
                </div>
                <div className="form-group">
                  <label>Due Date</label>
                  <input type="date" name="dueDate" value={form.dueDate} onChange={handleFormChange} required />
                </div>
                <div className="form-group full-width">
                  <label>Description</label>
                  <textarea name="description" value={form.description} onChange={handleFormChange} rows={4} required />
                </div>
                <button type="submit" className="submit-btn" disabled={submitting}>
                  {submitting ? "Posting..." : "Post Assignment"}
                </button>
              </form>
            </div>
          )}

          <div className="card">
            <h2 className="card-title">All Assignments</h2>
            {error && <p className="error-msg">{error}</p>}
            {loading ? (
              <p className="loading-msg">Loading...</p>
            ) : assignments.length === 0 ? (
              <p className="loading-msg">No assignments yet.</p>
            ) : (
              <ul className="assignments-list">
                {assignments.map(a => (
                  <li key={a._id} className="assignment-item">
                    <div className="assignment-header">
                      <div>
                        <h3 className="assignment-title">{a.title}</h3>
                        <span className="assignment-meta">
                          {a.course?.courseName || "—"} • Due {formatDate(a.dueDate)} • Posted by {a.postedBy?.name || "Unknown"}
                        </span>
                      </div>
                      {canPost && <button className="delete-btn" onClick={() => handleDelete(a._id)}>Delete</button>}
                    </div>
                    <p className="assignment-desc">{a.description}</p>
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

export default Assignments;
