import { BrowserRouter, Routes, Route } from "react-router-dom";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import Students from "./pages/Students";
import Courses from "./pages/Courses";
import Attendance from "./pages/Attendance";
import Results from "./pages/Results";
import Assignments from "./pages/Assignments";
import Events from "./pages/Events";
import Notices from "./pages/Notices";
import Leave from "./pages/Leave";
import Complaints from "./pages/Complaints";
import PrivateRoute from "./components/PrivateRoute";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Login />} />

        <Route path="/dashboard"   element={<PrivateRoute><Dashboard   /></PrivateRoute>} />
        <Route path="/students"    element={<PrivateRoute><Students    /></PrivateRoute>} />
        <Route path="/courses"     element={<PrivateRoute><Courses     /></PrivateRoute>} />
        <Route path="/attendance"  element={<PrivateRoute><Attendance  /></PrivateRoute>} />
        <Route path="/results"     element={<PrivateRoute><Results     /></PrivateRoute>} />
        <Route path="/assignments" element={<PrivateRoute><Assignments /></PrivateRoute>} />
        <Route path="/events"      element={<PrivateRoute><Events      /></PrivateRoute>} />
        <Route path="/notices"     element={<PrivateRoute><Notices     /></PrivateRoute>} />
        <Route path="/leave"       element={<PrivateRoute><Leave       /></PrivateRoute>} />
        <Route path="/complaints"  element={<PrivateRoute><Complaints  /></PrivateRoute>} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
