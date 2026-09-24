import { useEffect, useState } from "react";
import {
  AreaChart, Area, BarChart, Bar, XAxis, YAxis,
  Tooltip, ResponsiveContainer, CartesianGrid
} from "recharts";
import API from "../api/axios";
import Navbar from "../components/Navbar";
import "./Dashboard.css";

// placeholder chart data
const performanceData = [
  { month: "Jan", value: 42 },
  { month: "Feb", value: 55 },
  { month: "Mar", value: 48 },
  { month: "Apr", value: 70 },
  { month: "May", value: 63 },
  { month: "Jun", value: 78 },
  { month: "Jul", value: 72 },
];

const attendanceBarData = [
  { month: "Jan", present: 65, absent: 35 },
  { month: "Feb", present: 72, absent: 28 },
  { month: "Mar", present: 58, absent: 42 },
  { month: "Apr", present: 80, absent: 20 },
  { month: "May", present: 75, absent: 25 },
  { month: "Jun", present: 68, absent: 32 },
];

// try a request but don't throw — just return null on failure
async function safeFetch(fn) {
  try {
    return await fn();
  } catch {
    return null;
  }
}

function Dashboard() {
  const role = localStorage.getItem("role") || "student";

  const [stats, setStats] = useState(null);
  const [atRisk, setAtRisk] = useState([]);
  const [notices, setNotices] = useState([]);
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchAll = async () => {
      // everyone can see courses and notices
      const [coursesRes, noticesRes] = await Promise.all([
        safeFetch(() => API.get("/courses")),
        safeFetch(() => API.get("/notices")),
      ]);

      setCourses(coursesRes?.data || []);
      setNotices((noticesRes?.data || []).slice(0, 4));

      // admin + faculty + hod get full stats
      if (role === "admin" || role === "faculty" || role === "hod") {
        const [studentsRes, facultyRes, atRiskRes] = await Promise.all([
          safeFetch(() => API.get("/students")),
          safeFetch(() => API.get("/faculty")),
          safeFetch(() => API.get("/attendance/at-risk")),
        ]);

        setStats({
          totalStudents: studentsRes?.data?.totalStudents ?? "—",
          totalFaculty:  facultyRes?.data?.length ?? "—",
          totalCourses:  coursesRes?.data?.length ?? 0,
          atRiskCount:   atRiskRes?.data?.length ?? "—",
        });
        setAtRisk((atRiskRes?.data || []).slice(0, 4));
      } else {
        // student — only show what they can see
        setStats({
          totalCourses: coursesRes?.data?.length ?? 0,
        });
      }

      setLoading(false);
    };

    fetchAll();
  }, [role]);

  const today = new Date().toLocaleDateString("en-US", {
    month: "long", day: "numeric", weekday: "long",
  });

  // stat cards vary by role
  const statCards = (role === "student")
    ? [
        { label: "Courses Available", value: courses.length, icon: "📚", bg: "#fff7ed", color: "#f59e0b" },
        { label: "Notices",           value: notices.length, icon: "📋", bg: "#eff4ff", color: "#2563eb" },
      ]
    : [
        { label: "Students",  value: stats?.totalStudents ?? 0, icon: "🎓", bg: "#eff4ff", color: "#2563eb" },
        { label: "Faculty",   value: stats?.totalFaculty  ?? 0, icon: "👩‍🏫", bg: "#f0fdf4", color: "#16a34a" },
        { label: "Courses",   value: stats?.totalCourses  ?? 0, icon: "📚", bg: "#fff7ed", color: "#f59e0b" },
        { label: "At-Risk",   value: stats?.atRiskCount   ?? 0, icon: "⚠️", bg: "#fef2f2", color: "#ef4444" },
      ];

  return (
    <div className="page-layout">
      <Navbar />
      <main className="page-content">

        <div className="page-header">
          <h1 className="page-title">Dashboard</h1>
        </div>

        {loading ? (
          <p className="loading-msg">Loading...</p>
        ) : (
          <>
            {/* stat cards */}
            <div className={`stats-grid stats-grid-${statCards.length}`}>
              {statCards.map((card) => (
                <div className="stat-card" key={card.label}>
                  <div className="stat-card-left">
                    <span className="stat-label">{card.label}</span>
                    <span className="stat-value">{card.value}</span>
                  </div>
                  <div className="stat-card-icon" style={{ background: card.bg }}>
                    {card.icon}
                  </div>
                </div>
              ))}
            </div>

            {/* charts */}
            <div className="charts-row">
              <div className="chart-card">
                <div className="chart-card-header">
                  <span className="chart-card-title">Attendance Trend</span>
                  <span className="chart-badge">Last 6 Months</span>
                </div>
                <ResponsiveContainer width="100%" height={200}>
                  <AreaChart data={performanceData}>
                    <defs>
                      <linearGradient id="grad" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%"  stopColor="#2563eb" stopOpacity={0.15} />
                        <stop offset="95%" stopColor="#2563eb" stopOpacity={0} />
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke="#f0f2f8" />
                    <XAxis dataKey="month" tick={{ fontSize: 11, fill: "#8b90a7" }} axisLine={false} tickLine={false} />
                    <YAxis tick={{ fontSize: 11, fill: "#8b90a7" }} axisLine={false} tickLine={false} />
                    <Tooltip contentStyle={{ border: "none", borderRadius: 8, boxShadow: "0 4px 16px rgba(0,0,0,0.1)", fontSize: 12 }} />
                    <Area type="monotone" dataKey="value" stroke="#2563eb" strokeWidth={2} fill="url(#grad)" dot={{ r: 3, fill: "#2563eb" }} />
                  </AreaChart>
                </ResponsiveContainer>
              </div>

              <div className="chart-card">
                <div className="chart-card-header">
                  <span className="chart-card-title">Present vs Absent</span>
                  <span className="chart-badge">Last 6 Months</span>
                </div>
                <ResponsiveContainer width="100%" height={200}>
                  <BarChart data={attendanceBarData} barSize={10}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#f0f2f8" />
                    <XAxis dataKey="month" tick={{ fontSize: 11, fill: "#8b90a7" }} axisLine={false} tickLine={false} />
                    <YAxis tick={{ fontSize: 11, fill: "#8b90a7" }} axisLine={false} tickLine={false} />
                    <Tooltip contentStyle={{ border: "none", borderRadius: 8, boxShadow: "0 4px 16px rgba(0,0,0,0.1)", fontSize: 12 }} />
                    <Bar dataKey="present" fill="#2563eb" radius={[4, 4, 0, 0]} name="Present" />
                    <Bar dataKey="absent"  fill="#10b981" radius={[4, 4, 0, 0]} name="Absent"  />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* bottom row */}
            <div className="bottom-row">
              {/* at-risk — admin / faculty / hod */}
              {(role === "admin" || role === "faculty" || role === "hod") ? (
                <div className="info-card">
                  <div className="info-card-header">
                    <span className="info-card-title">At-Risk Students</span>
                    <button className="view-all-btn" onClick={() => window.location.href = "/attendance"}>
                      View All
                    </button>
                  </div>
                  {atRisk.length === 0 ? (
                    <p className="loading-msg">No at-risk students right now.</p>
                  ) : (
                    <div className="risk-list">
                      {atRisk.map((item, i) => (
                        <div className="risk-item" key={i}>
                          <div className="risk-avatar">
                            {item.studentInfo?.rollNumber?.charAt(0) || "S"}
                          </div>
                          <div className="risk-info">
                            <div className="risk-name">{item.studentInfo?.rollNumber || "Unknown"}</div>
                            <div className="risk-sub">{item.presentCount} / {item.totalClasses} classes</div>
                          </div>
                          <span className="risk-percent">{item.percentage.toFixed(0)}%</span>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              ) : (
                /* student sees available courses instead */
                <div className="info-card">
                  <div className="info-card-header">
                    <span className="info-card-title">Available Courses</span>
                  </div>
                  {courses.length === 0 ? (
                    <p className="loading-msg">No courses found.</p>
                  ) : (
                    <div className="risk-list">
                      {courses.slice(0, 5).map((c) => (
                        <div className="risk-item" key={c._id}>
                          <div className="risk-avatar" style={{ background: "linear-gradient(135deg,#2563eb,#4f46e5)" }}>
                            {c.courseCode?.charAt(0) || "C"}
                          </div>
                          <div className="risk-info">
                            <div className="risk-name">{c.courseName}</div>
                            <div className="risk-sub">{c.courseCode}</div>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )}

              {/* recent notices — everyone sees this */}
              <div className="info-card">
                <div className="info-card-header">
                  <span className="info-card-title">Recent Notices</span>
                  <button className="view-all-btn" onClick={() => window.location.href = "/notices"}>
                    View All
                  </button>
                </div>
                {notices.length === 0 ? (
                  <p className="loading-msg">No notices yet.</p>
                ) : (
                  <div className="notice-preview-list">
                    {notices.map((n) => (
                      <div className="notice-preview-item" key={n._id}>
                        <div className="notice-dot" />
                        <div>
                          <div className="notice-preview-title">{n.title}</div>
                          <div className="notice-preview-meta">
                            {n.postedBy?.name} · {new Date(n.createdAt).toLocaleDateString("en-IN", { day: "numeric", month: "short" })}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </>
        )}
      </main>
    </div>
  );
}

export default Dashboard;
