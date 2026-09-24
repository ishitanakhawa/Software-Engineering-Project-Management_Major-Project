import { useEffect, useState } from "react";
import API from "../api/axios";
import Navbar from "../components/Navbar";
import "./Attendance.css";

function Attendance() {
  const role = localStorage.getItem("role");

  const [form, setForm] = useState({ student: "", course: "", date: "", status: "present" });
  const [formMsg, setFormMsg] = useState({ text: "", type: "" });
  const [submitting, setSubmitting] = useState(false);

  const [atRisk, setAtRisk] = useState([]);
  const [atRiskLoading, setAtRiskLoading] = useState(true);
  const [atRiskError, setAtRiskError] = useState("");

  const [students, setStudents] = useState([]);
  const [courses, setCourses] = useState([]);

  useEffect(() => {
    const loadData = async () => {
      try {
        const [studentsRes, coursesRes, atRiskRes] = await Promise.all([
          API.get("/students", { params: { limit: 100 } }),
          API.get("/courses"),
          API.get("/attendance/at-risk"),
        ]);
        setStudents(studentsRes.data.students);
        setCourses(coursesRes.data);
        setAtRisk(atRiskRes.data);
      } catch (err) {
        setAtRiskError("Failed to load data.");
        console.error(err);
      } finally {
        setAtRiskLoading(false);
      }
    };
    loadData();
  }, []);

  const handleFormChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleMarkAttendance = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setFormMsg({ text: "", type: "" });
    try {
      await API.post("/attendance", form);
      setFormMsg({ text: "Attendance marked successfully!", type: "success" });
      setForm({ student: "", course: "", date: "", status: "present" });
    } catch (err) {
      setFormMsg({
        text: err.response?.data?.message || "Failed to mark attendance.",
        type: "error",
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="page-layout">
      <Navbar />
      <main className="page-content">
        <div className="page-header">
          <h1 className="page-title">Attendance</h1>
          <p className="page-subtitle">Mark attendance and track at-risk students</p>
        </div>

        <div className="attendance-grid">
          {/* left — mark attendance (faculty + hod) */}
          {(role === "faculty" || role === "hod") ? (
            <div className="card">
              <h2 className="card-title">Mark Attendance</h2>

              {formMsg.text && (
                <p className={formMsg.type === "success" ? "success-msg" : "error-msg"}>
                  {formMsg.text}
                </p>
              )}

              <form onSubmit={handleMarkAttendance} className="attendance-form">
                <div className="form-group">
                  <label>Student</label>
                  <select name="student" value={form.student} onChange={handleFormChange} required>
                    <option value="">— Select Student —</option>
                    {students.map((s) => (
                      <option key={s._id} value={s._id}>
                        {s.user?.name} ({s.rollNumber})
                      </option>
                    ))}
                  </select>
                </div>

                <div className="form-group">
                  <label>Course</label>
                  <select name="course" value={form.course} onChange={handleFormChange} required>
                    <option value="">— Select Course —</option>
                    {courses.map((c) => (
                      <option key={c._id} value={c._id}>
                        {c.courseName} ({c.courseCode})
                      </option>
                    ))}
                  </select>
                </div>

                <div className="form-group">
                  <label>Date</label>
                  <input type="date" name="date" value={form.date} onChange={handleFormChange} required />
                </div>

                <div className="form-group">
                  <label>Status</label>
                  <select name="status" value={form.status} onChange={handleFormChange}>
                    <option value="present">Present</option>
                    <option value="absent">Absent</option>
                  </select>
                </div>

                <button type="submit" className="submit-btn" disabled={submitting}>
                  {submitting ? "Marking..." : "Mark Attendance"}
                </button>
              </form>
            </div>
          ) : (
            /* for non-faculty, show a note instead */
            <div className="card">
              <h2 className="card-title">Attendance</h2>
              <p className="loading-msg">Only faculty can mark attendance.</p>
            </div>
          )}

          {/* right — at-risk list */}
          <div className="card">
            <h2 className="card-title">
              At-Risk Students
              {atRisk.length > 0 && (
                <span className="risk-count-badge">{atRisk.length} students</span>
              )}
            </h2>

            {atRiskError && <p className="error-msg">{atRiskError}</p>}

            {atRiskLoading ? (
              <p className="loading-msg">Loading...</p>
            ) : atRisk.length === 0 ? (
              <p className="loading-msg">No at-risk students right now.</p>
            ) : (
              <div className="table-wrapper">
                <table className="students-table">
                  <thead>
                    <tr>
                      <th>#</th>
                      <th>Roll Number</th>
                      <th>Attended</th>
                      <th>Progress</th>
                      <th>%</th>
                    </tr>
                  </thead>
                  <tbody>
                    {atRisk.map((item, index) => (
                      <tr key={item._id}>
                        <td>{index + 1}</td>
                        <td>{item.studentInfo?.rollNumber || "—"}</td>
                        <td>{item.presentCount} / {item.totalClasses}</td>
                        <td>
                          <div className="progress-wrap">
                            <div className="progress-bar-bg">
                              <div
                                className="progress-bar-fill"
                                style={{ width: `${item.percentage.toFixed(0)}%` }}
                              />
                            </div>
                          </div>
                        </td>
                        <td>
                          <span className="percent-pill">
                            {item.percentage.toFixed(1)}%
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}

export default Attendance;
