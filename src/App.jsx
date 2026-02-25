import { Routes, Route, Link } from "react-router-dom";
import Home from "./pages/Home";
import EmployeeList from "./pages/EmployeeList";
import JobPostForm from "./pages/JobPostForm";
import JobPostList from "./pages/JobPostList";

function App() {

  return (
    <>
      <div className="text-xl p-4 bg-gray-200">
        Employee Management System
      </div>

      {/* Navigation */}
      <nav className="p-4 space-x-4">
        <Link to="/" className="text-blue-600">Home</Link>
        <Link to="/employees" className="text-blue-600">Employees</Link>
        <Link to="/jobs" className="text-blue-600">Jobs</Link>
        <Link to="/create-job" className="text-blue-600">Create Job</Link>
      </nav>

      {/* Routes */}
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/employees" element={<EmployeeList />} />
        <Route path="/create-job" element={<JobPostForm />} />
        <Route path="/jobs" element={<JobPostList />} />
      </Routes>
    </>
  );
}

export default App;