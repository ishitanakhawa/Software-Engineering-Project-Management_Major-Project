import { useEffect, useState } from "react";
import API from "../api/axios";
import Navbar from "../components/Navbar";
import "./Results.css";

function Results() {
  const role = localStorage.getItem("role");
  const canAdd = role === "admin" || role === "faculty" || role === "hod";
  const isStudent = role === "student";

  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  // for admin/faculty — dropdown of all students
  const [students, setStudents] = useState([]);
  const [selectedStudent, setSelectedStudent] = useState("");

  // for student — their own profile loaded automatically
  const [myStudentId, setMyStudentId] = useState(null);
  const [myStudentName, setMyStudentName] = useState("");

  const [courses, setCourses] = useState([]);
  const [form, setForm] = useState({ student: "", course: "", subject: "", marks: "", maxMarks: 100, grade: "" });
  const [formMsg, setFormMsg] = useState({ text: "", type: "" });
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (isStudent) {
      // students: find their own student document using /me
      API.get("/students/me")
        .then(res => {
          setMyStudentId(res.data._id);
          setMyStudentName(res.data.user?.name || "You");
          fetchResults(res.data._id);
        })
        .catch(() => setError("Could not find your student profile. Ask an admin to create one."));
    } else {
      // admin/faculty: load the student dropdown
      API.get("/students", { params: { limit: 100 } })
        .then(res => setStudents(res.data.students))
        .catch(() => {});
    }

    // everyone needs courses if they can add results
    if (canAdd) {
      API.get("/courses").then(res => setCourses(res.data)).catch(() => {});
    }
  }, [isStudent, canAdd]);

  const fetchResults = async (studentId) => {
    if (!studentId) return;
    setLoading(true);
    setError("");
    try {
      const res = await API.get(`/results/student/${studentId}`);
      setResults(res.data);
    } catch (err) {
      setError("Could not load results.");
    } finally {
      setLoading(false);
    }
  };

  const handleStudentChange = (e) => {
    setSelectedStudent(e.target.value);
    fetchResults(e.target.value);
  };

  const handleFormChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleAddResult = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setFormMsg({ text: "", type: "" });
    try {
      await API.post("/results", form);
      setFormMsg({ text: "Result added successfully!", type: "success" });
      setForm({ student: "", course: "", subject: "", marks: "", maxMarks: 100, grade: "" });
      // refresh if we're viewing that student
      const targetId = form.student;
      if (isStudent && myStudentId) fetchResults(myStudentId);
      else if (selectedStudent && selectedStudent === targetId) fetchResults(selectedStudent);
    } catch (err) {
      setFormMsg({ text: err.response?.data?.message || "Failed to add result.", type: "error" });
    } finally {
      setSubmitting(false);
    }
  };

  const gradeColor = (grade) => {
    const map = { "A+": "#16a34a", A: "#16a34a", B: "#2563eb", C: "#f59e0b", D: "#ef4444", F: "#dc2626" };
    return map[grade] || "#6b7280";
  };

  // figure out display name for the results panel heading
  const displayName = isStudent
    ? myStudentName
    : selectedStudent
      ? students.find(s => s._id === selectedStudent)?.user?.name || "Student"
      : null;

  return (
    <div className="page-layout">
      <Navbar />
      <main className="page-content">
        <div className="page-header">
          <h1 className="page-title">Results</h1>
          <p className="page-subtitle">
            {isStudent ? "Your academic results" : "View and manage student exam results"}
          </p>
        </div>

        <div className="results-layout">
          {/* left panel */}
          <div className="results-left">
            {/* add result form — faculty/admin only */}
            {canAdd && (
              <div className="card" style={{ marginBottom: 24 }}>
                <h2 className="card-title">Add Result</h2>
                {formMsg.text && (
                  <p className={formMsg.type === "success" ? "success-msg" : "error-msg"}>{formMsg.text}</p>
                )}
                <form onSubmit={handleAddResult} className="result-form">
                  <div className="form-group">
                    <label>Student</label>
                    <select name="student" value={form.student} onChange={handleFormChange} required>
                      <option value="">— Select Student —</option>
                      {students.map(s => (
                        <option key={s._id} value={s._id}>{s.user?.name} ({s.rollNumber})</option>
                      ))}
                    </select>
                  </div>
                  <div className="form-group">
                    <label>Course</label>
                    <select name="course" value={form.course} onChange={handleFormChange} required>
                      <option value="">— Select Course —</option>
                      {courses.map(c => <option key={c._id} value={c._id}>{c.courseName}</option>)}
                    </select>
                  </div>
                  <div className="form-group">
                    <label>Subject</label>
                    <input type="text" name="subject" value={form.subject} onChange={handleFormChange} required />
                  </div>
                  <div className="form-group">
                    <label>Marks</label>
                    <input type="number" name="marks" value={form.marks} onChange={handleFormChange} min={0} required />
                  </div>
                  <div className="form-group">
                    <label>Max Marks</label>
                    <input type="number" name="maxMarks" value={form.maxMarks} onChange={handleFormChange} min={1} required />
                  </div>
                  <div className="form-group">
                    <label>Grade</label>
                    <select name="grade" value={form.grade} onChange={handleFormChange} required>
                      <option value="">— Grade —</option>
                      {["A+", "A", "B", "C", "D", "F"].map(g => <option key={g}>{g}</option>)}
                    </select>
                  </div>
                  <button type="submit" className="submit-btn" disabled={submitting} style={{ gridColumn: "1 / -1" }}>
                    {submitting ? "Adding..." : "Add Result"}
                  </button>
                </form>
              </div>
            )}

            {/* student picker — admin/faculty only */}
            {!isStudent && (
              <div className="card">
                <h2 className="card-title">View Results</h2>
                <div className="form-group">
                  <label>Select Student</label>
                  <select value={selectedStudent} onChange={handleStudentChange}>
                    <option value="">— Pick a student —</option>
                    {students.map(s => (
                      <option key={s._id} value={s._id}>{s.user?.name} ({s.rollNumber})</option>
                    ))}
                  </select>
                </div>
              </div>
            )}

            {/* for student — show their own info card */}
            {isStudent && myStudentId && (
              <div className="card">
                <h2 className="card-title">Your Profile</h2>
                <p style={{ fontSize: "0.88rem", color: "#6b7280" }}>
                  Showing all results linked to your student account.
                </p>
              </div>
            )}
          </div>

          {/* right — results table */}
          <div className="card results-right">
            <h2 className="card-title">
              {displayName ? `Results — ${displayName}` : "Select a student to view results"}
            </h2>

            {error && <p className="error-msg">{error}</p>}

            {/* student role but no profile found */}
            {isStudent && !myStudentId && !error && (
              <p className="loading-msg">Loading your profile...</p>
            )}

            {/* not a student and nothing selected yet */}
            {!isStudent && !selectedStudent && (
              <p className="loading-msg">No student selected.</p>
            )}

            {loading ? (
              <p className="loading-msg">Loading results...</p>
            ) : (displayName && !loading) ? (
              results.length === 0 ? (
                <p className="loading-msg">No results found yet.</p>
              ) : (
                <>
                  {/* summary row */}
                  <div className="results-summary">
                    <div className="summary-item">
                      <span className="summary-label">Subjects</span>
                      <span className="summary-value">{results.length}</span>
                    </div>
                    <div className="summary-item">
                      <span className="summary-label">Avg Score</span>
                      <span className="summary-value">
                        {(results.reduce((acc, r) => acc + (r.marks / r.maxMarks) * 100, 0) / results.length).toFixed(1)}%
                      </span>
                    </div>
                    <div className="summary-item">
                      <span className="summary-label">Best Grade</span>
                      <span className="summary-value">
                        {results.slice().sort((a, b) => b.marks - a.marks)[0]?.grade || "—"}
                      </span>
                    </div>
                  </div>

                  <div className="table-wrapper">
                    <table className="results-table">
                      <thead>
                        <tr>
                          <th>#</th>
                          <th>Subject</th>
                          <th>Course</th>
                          <th>Marks</th>
                          <th>%</th>
                          <th>Grade</th>
                        </tr>
                      </thead>
                      <tbody>
                        {results.map((r, i) => {
                          const pct = ((r.marks / r.maxMarks) * 100).toFixed(1);
                          return (
                            <tr key={r._id}>
                              <td>{i + 1}</td>
                              <td>{r.subject}</td>
                              <td>{r.course?.courseName || "—"}</td>
                              <td>{r.marks} / {r.maxMarks}</td>
                              <td>
                                <div className="marks-bar-wrap">
                                  <div className="marks-bar-bg">
                                    <div className="marks-bar-fill" style={{ width: `${pct}%`, background: gradeColor(r.grade) }} />
                                  </div>
                                  <span className="marks-pct">{pct}%</span>
                                </div>
                              </td>
                              <td>
                                <span className="grade-pill" style={{ color: gradeColor(r.grade), background: gradeColor(r.grade) + "18" }}>
                                  {r.grade}
                                </span>
                              </td>
                            </tr>
                          );
                        })}
                      </tbody>
                    </table>
                  </div>
                </>
              )
            ) : null}
          </div>
        </div>
      </main>
    </div>
  );
}

export default Results;
