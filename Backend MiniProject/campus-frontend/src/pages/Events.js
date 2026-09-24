import { useEffect, useState } from "react";
import API from "../api/axios";
import Navbar from "../components/Navbar";
import "./Events.css";

function Events() {
  const role = localStorage.getItem("role");
  const canPost = role === "admin" || role === "faculty" || role === "hod";

  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [form, setForm] = useState({ title: "", description: "", date: "", venue: "" });
  const [formMsg, setFormMsg] = useState({ text: "", type: "" });
  const [submitting, setSubmitting] = useState(false);

  const fetchEvents = async () => {
    setLoading(true);
    try {
      const res = await API.get("/events");
      setEvents(res.data);
    } catch (err) {
      setError("Could not load events.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchEvents(); }, []);

  const handleFormChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleCreate = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setFormMsg({ text: "", type: "" });
    try {
      await API.post("/events", form);
      setFormMsg({ text: "Event created!", type: "success" });
      setForm({ title: "", description: "", date: "", venue: "" });
      fetchEvents();
    } catch (err) {
      setFormMsg({ text: err.response?.data?.message || "Failed to create.", type: "error" });
    } finally {
      setSubmitting(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this event?")) return;
    try {
      await API.delete(`/events/${id}`);
      setEvents((prev) => prev.filter((e) => e._id !== id));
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
          <h1 className="page-title">Events</h1>
          <p className="page-subtitle">Campus events and activities</p>
        </div>

        <div className="events-grid">
          {canPost && (
            <div className="card">
              <h2 className="card-title">Create Event</h2>
              {formMsg.text && <p className={formMsg.type === "success" ? "success-msg" : "error-msg"}>{formMsg.text}</p>}
              <form onSubmit={handleCreate} className="event-form">
                <div className="form-group">
                  <label>Title</label>
                  <input type="text" name="title" value={form.title} onChange={handleFormChange} required />
                </div>
                <div className="form-group">
                  <label>Date</label>
                  <input type="date" name="date" value={form.date} onChange={handleFormChange} required />
                </div>
                <div className="form-group">
                  <label>Venue</label>
                  <input type="text" name="venue" value={form.venue} onChange={handleFormChange} required />
                </div>
                <div className="form-group full-width">
                  <label>Description</label>
                  <textarea name="description" value={form.description} onChange={handleFormChange} rows={4} required />
                </div>
                <button type="submit" className="submit-btn" disabled={submitting}>
                  {submitting ? "Creating..." : "Create Event"}
                </button>
              </form>
            </div>
          )}

          <div className="card">
            <h2 className="card-title">All Events</h2>
            {error && <p className="error-msg">{error}</p>}
            {loading ? <p className="loading-msg">Loading...</p> : events.length === 0 ? (
              <p className="loading-msg">No events yet.</p>
            ) : (
              <ul className="events-list">
                {events.map(ev => (
                  <li key={ev._id} className="event-item">
                    <div className="event-header">
                      <div>
                        <h3 className="event-title">{ev.title}</h3>
                        <span className="event-meta">{formatDate(ev.date)} • {ev.venue}</span>
                      </div>
                      {canPost && <button className="delete-btn" onClick={() => handleDelete(ev._id)}>Delete</button>}
                    </div>
                    <p className="event-desc">{ev.description}</p>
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

export default Events;
