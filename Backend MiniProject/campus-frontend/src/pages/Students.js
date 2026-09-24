import { useEffect, useState } from "react";
import API from "../api/axios";
import Navbar from "../components/Navbar";
import "./Students.css";

function Students() {
  const [students, setStudents] = useState([]);
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [totalStudents, setTotalStudents] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchStudents = async (searchVal, pageVal) => {
    setLoading(true);
    try {
      const res = await API.get("/students", {
        params: { search: searchVal, page: pageVal, limit: 10 },
      });
      setStudents(res.data.students);
      setTotalPages(res.data.totalPages);
      setTotalStudents(res.data.totalStudents);
    } catch (err) {
      setError("Could not load students.");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchStudents(search, page);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [page]);

  const handleSearch = (e) => {
    e.preventDefault();
    setPage(1);
    fetchStudents(search, 1);
  };

  const handleClear = () => {
    setSearch("");
    setPage(1);
    fetchStudents("", 1);
  };

  return (
    <div className="page-layout">
      <Navbar />
      <main className="page-content">
        <div className="page-header">
          <h1 className="page-title">Students</h1>
          <p className="page-subtitle">{totalStudents} total students enrolled</p>
        </div>

        {error && <p className="error-msg">{error}</p>}

        {/* toolbar */}
        <div className="toolbar">
          <form onSubmit={handleSearch} className="search-form">
            <div className="search-input-wrap">
              <span className="search-icon">🔍</span>
              <input
                type="text"
                placeholder="Search by roll number..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="search-input"
              />
            </div>
            <button type="submit" className="search-btn">Search</button>
            {search && (
              <button type="button" className="clear-btn" onClick={handleClear}>
                Clear
              </button>
            )}
          </form>
        </div>

        {/* table */}
        <div className="table-card">
          {loading ? (
            <p className="loading-msg">Loading students...</p>
          ) : students.length === 0 ? (
            <p className="empty-msg">No students found.</p>
          ) : (
            <>
              <div className="table-wrapper">
                <table className="students-table">
                  <thead>
                    <tr>
                      <th>#</th>
                      <th>Name</th>
                      <th>Email</th>
                      <th>Roll Number</th>
                      <th>Course</th>
                      <th>Year</th>
                    </tr>
                  </thead>
                  <tbody>
                    {students.map((student, index) => {
                      const name = student.user?.name || "—";
                      const initial = name.charAt(0).toUpperCase();
                      return (
                        <tr key={student._id}>
                          <td>
                            <span className="row-num">
                              {(page - 1) * 10 + index + 1}
                            </span>
                          </td>
                          <td>
                            <div className="name-cell">
                              <div className="table-avatar">{initial}</div>
                              {name}
                            </div>
                          </td>
                          <td>{student.user?.email || "—"}</td>
                          <td>{student.rollNumber}</td>
                          <td>
                            {student.course ? (
                              <span className="course-tag">
                                {student.course.courseCode}
                              </span>
                            ) : "—"}
                          </td>
                          <td>Year {student.year}</td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>

              <div className="table-footer">
                <span className="page-info-text">
                  Page {page} of {totalPages}
                </span>
                <div className="pagination">
                  <button
                    className="page-btn"
                    onClick={() => setPage((p) => p - 1)}
                    disabled={page === 1}
                  >
                    ← Prev
                  </button>
                  <span className="page-num">{page}</span>
                  <button
                    className="page-btn"
                    onClick={() => setPage((p) => p + 1)}
                    disabled={page === totalPages}
                  >
                    Next →
                  </button>
                </div>
              </div>
            </>
          )}
        </div>
      </main>
    </div>
  );
}

export default Students;
