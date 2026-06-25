import { BrowserRouter, Routes, Route } from "react-router-dom";

import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import Jobs from "./pages/Jobs";
import Recommendations from "./pages/Recommendation";
import SavedJobs from "./pages/SavedJobs";
import AppliedJobs from "./pages/AppliedJobs";
import ResumeAnalyzer from "./pages/ResumeAnalyzer";
import ApplicationTracker from "./pages/ApplicationTracker";
import Profile from "./pages/Profile";
import CareerAdvisor from "./pages/CareerAdvisor";
import InterviewPrep from "./pages/InterviewPrep";
import CoverLetter from "./pages/CoverLetter";

function App() {
  return (
    <BrowserRouter>
      <Routes>

        <Route path="/" element={<Login />} />

        <Route path="/register" element={<Register />} />

        <Route path="/dashboard" element={<Dashboard />} />
        <Route
  path="/jobs"
  element={<Jobs />}
/>
      <Route
  path="/recommendations"
  element={<Recommendations />}
/>

      <Route
  path="/saved-jobs"
  element={<SavedJobs />}
/>

      <Route
  path="/applied-jobs"
  element={<AppliedJobs />}
/>

      <Route
  path="/resume"
  element={<ResumeAnalyzer />}
/>

      <Route
  path="/applications"
  element={<ApplicationTracker />}
/>

      <Route
  path="/profile"
  element={<Profile />}
/>

      <Route
  path="/career-advisor"
  element={<CareerAdvisor />}
/>

      <Route
  path="/interview-prep"
  element={<InterviewPrep />}
/>

      <Route
  path="/cover-letter"
  element={<CoverLetter />}
/>

      </Routes>
    </BrowserRouter>
  );
}

export default App;