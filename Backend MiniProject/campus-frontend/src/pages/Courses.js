import { useEffect, useState } from "react";
import API from "../api/axios";
import Navbar from "../components/Navbar";
import "./Courses.css";

function Courses() {
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchCourses = async () => {
      try {
        const res = await API.get("/courses");
        setCourses(res.data);
      } catch (err) {
        setError("Could not load courses.");
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchCourses();
  }, []);

  // give each course a consistent colour based on its index
  const cardColors = [
    { bg: "#eff4ff", accent: "#2563eb" },
    { bg: "#f0fdf4", accent: "#16a34a" },
    { bg: "#fff7ed", accent: "#f59e0b" },
    { bg: "#fdf4ff", accent: "#9333ea" },
    { bg: "#fef2f2", accent: "#ef4444" },
    { bg: "#f0fdfa", accent: "#0d9488" },
  ];

  return (
    <div className="page-layout">
      <Navbar />
      <main className="page-content">
        <div className="page-header">
          <h1 className="page-title">Courses</h1>
          <p className="page-subtitle">{courses.length} courses available</p>
        </div>

        {error && <p className="error-msg">{error}</p>}

        {loading ? (
          <p className="loading-msg">Loading courses...</p>
        ) : courses.length === 0 ? (
          <p className="loading-msg">No courses found.</p>
        ) : (
          <div className="courses-grid">
            {courses.map((course, index) => {
              const color = cardColors[index % cardColors.length];
              return (
                <div className="course-card" key={course._id}>
                  {/* top accent bar */}
                  <div
                    className="course-card-bar"
                    style={{ background: color.accent }}
                  />

                  <div className="course-card-body">
                    {/* icon badge */}
                    <div
                      className="course-icon"
                      style={{ background: color.bg, color: color.accent }}
                    >
                      📚
                    </div>

                    <div className="course-info">
                      <h3 className="course-name">{course.courseName}</h3>
                      <span
                        className="course-code-tag"
                        style={{ background: color.bg, color: color.accent }}
                      >
                        {course.courseCode}
                      </span>
                    </div>

                    <div className="course-meta-row">
                      <div className="course-meta-item">
                        <span className="meta-label">Department</span>
                        <span className="meta-value">{course.department}</span>
                      </div>
                      <div className="course-meta-item">
                        <span className="meta-label">Duration</span>
                        <span className="meta-value">{course.duration} yr{course.duration > 1 ? "s" : ""}</span>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </main>
    </div>
  );
}

export default Courses;
