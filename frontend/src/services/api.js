import axios from "axios";

const API = axios.create({
baseURL: "http://127.0.0.1:8000"
});

export const registerUser = (userData) =>
API.post("/users/register", userData);

export const loginUser = (userData) =>
API.post("/users/login", userData);

export const getAnalytics = () =>
API.get("/analytics");

export const saveJob = (jobId) =>
API.post(`/saved-jobs/${jobId}`);

export const getSavedJobs = () =>
API.get("/saved-jobs");

export const applyJob = (jobId) =>
API.post(`/applied-jobs/${jobId}`);

export const getAppliedJobs = () =>
API.get("/applied-jobs");

export const getTopSkills = () =>
  API.get("/analytics/top-skills");

export const getTopLocations = () =>
  API.get("/analytics/top-locations");

export const matchResume = (data) =>
  API.post(
    "/resume-match",
    data
  );

export default API;
