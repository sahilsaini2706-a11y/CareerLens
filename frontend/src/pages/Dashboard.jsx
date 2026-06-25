import { useEffect, useState } from "react";
import { getAnalytics } from "../services/api";

import {
BarChart,
Bar,
XAxis,
YAxis,
Tooltip,
ResponsiveContainer,
PieChart,
Pie,
Cell
} from "recharts";

import {
  getTopSkills,
  getTopLocations
} from "../services/api";

function Dashboard() {

const [analytics, setAnalytics] = useState({
total_jobs: 0,
companies: 0,
average_salary: 0,
top_skill: ""
});

const [topSkills, setTopSkills] = useState([]);
const [topLocations, setTopLocations] = useState([]);


useEffect(() => {


const loadData = async () => {

  try {

    const response =
      await getAnalytics();

    setAnalytics(
      response.data
    );

    setTopSkills(
      response.data.top_skills || []
    );

    const locationsRes =
  await getTopLocations();

setTopLocations(
  locationsRes.data
);

  } catch (error) {

    console.log(
      "Dashboard Error:",
      error
    );

  }

};

loadData();

}, []);

const COLORS = [
"#2563eb",
"#16a34a",
"#f59e0b",
"#ef4444",
"#8b5cf6"
];
console.log(topLocations);

return (

<div
  style={{
    display: "flex",
    minHeight: "100vh",
    background: "#f3f4f6"
  }}
>

  {/* Sidebar */}

  <div
    style={{
      width: "260px",
      background:
        "linear-gradient(180deg,#0f172a,#1e3a8a)",
      color: "white",
      padding: "20px"
    }}
  >

    <h2>🚀 CareerLens</h2>

    <hr />

    <a href="/" style={linkStyle}>
      📊 Dashboard
    </a>

    <a href="/jobs" style={linkStyle}>
      💼 Jobs
    </a>

    <a href="/recommendations" style={linkStyle}>
      🤖 Recommendations
    </a>

    <a href="/profile" style={linkStyle}>
      👤 Profile
    </a>

    <a href="/saved-jobs" style={linkStyle}>
      ⭐ Saved Jobs
    </a>

    <a href="/applied-jobs" style={linkStyle}>
      📤 Applied Jobs
    </a>

    <a href="/resume" style={linkStyle}>
      📄 Resume Analyzer
    </a>

    <a href="/applications" style={linkStyle}>
      📋 Applications
    </a>

    <a
  href="/career-advisor"
  style={linkStyle}
>
  🧠 Career Advisor
</a>

    <a href="/interview-prep" style={linkStyle}>
  🎤 Interview Prep
</a>

    <a href="/cover-letter" style={linkStyle}>
  📄 Cover Letter
</a>

  </div>

  {/* Main Content */}

  <div
    style={{
      flex: 1,
      padding: "30px"
    }}
  >

    {/* Header */}

    <div
      style={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center"
      }}
    >

      <div>

        <h1
          style={{
            margin: 0
          }}
        >
          CareerLens Dashboard
        </h1>

        <p
          style={{
            color: "#6b7280"
          }}
        >
          AI Powered Job Portal
        </p>

      </div>

    </div>

    {/* Welcome Banner */}

    <div
      style={{
        marginTop: "25px",
        background:
          "linear-gradient(135deg,#2563eb,#4f46e5)",
        color: "white",
        padding: "30px",
        borderRadius: "20px",
        boxShadow:
          "0 10px 25px rgba(37,99,235,0.25)"
      }}
    >

      <h2>
        🎯 Welcome to CareerLens
      </h2>

      <p>
        Discover jobs, analyze resumes,
        track applications and receive
        AI-powered career insights.
      </p>

    </div>

    {/* Analytics Cards */}

    <div
      style={{
        display: "grid",
        gridTemplateColumns:
          "repeat(4,1fr)",
        gap: "20px",
        marginTop: "25px"
      }}
    >

      <div style={cardStyle}>
        <h3>Total Jobs</h3>
        <h1>{analytics.total_jobs}</h1>
      </div>

      <div style={cardStyle}>
        <h3>Companies</h3>
        <h1>{analytics.companies}</h1>
      </div>

      <div style={cardStyle}>
        <h3>Avg Salary</h3>
        <h1>
          ₹
          {Number(
            analytics.average_salary
          ).toLocaleString()}
        </h1>
      </div>

      <div style={cardStyle}>
        <h3>Top Skill</h3>
        <h1>{analytics.top_skill}</h1>
      </div>

    </div>

    {/* Charts */}

    <div
      style={{
        display: "grid",
        gridTemplateColumns:
          "1fr 1fr",
        gap: "30px",
        marginTop: "40px"
      }}
    >

      {/* Skill Chart */}

      <div style={chartCard}>

        <h3>
          📈 Top Skills
        </h3>

        <ResponsiveContainer
          width="100%"
          height={300}
        >

          <BarChart
            data={topSkills}
          >

            <XAxis
              dataKey="skill"
            />

            <YAxis />

            <Tooltip />

            <Bar
              dataKey="count"
              fill="#2563eb"
            />

          </BarChart>

        </ResponsiveContainer>

      </div>

      {/* Location Chart */}

      <div style={chartCard}>

        <h3>
          📍 Jobs by Location
        </h3>

        <ResponsiveContainer
  width="100%"
  height={300}
>
  <PieChart>

    <Pie
  data={topLocations}
  dataKey="count"
  nameKey="location"
  outerRadius={100}
  label
>
  {topLocations.map((entry, index) => (
    <Cell
      key={index}
      fill={COLORS[index % COLORS.length]}
    />
  ))}
</Pie>
    <Tooltip
      formatter={(value) => [
        value,
        "Jobs"
      ]}
    />

  </PieChart>
</ResponsiveContainer>

      </div>

    </div>

  </div>

</div>

);

}

const linkStyle = {
color: "white",
textDecoration: "none",
display: "block",
marginTop: "10px",
padding: "12px",
borderRadius: "10px",
background:
"rgba(255,255,255,0.05)"
};

const cardStyle = {
background:
"linear-gradient(135deg,#2563eb,#1d4ed8)",
color: "white",
padding: "25px",
borderRadius: "20px",
boxShadow:
"0 10px 25px rgba(37,99,235,0.25)"
};

const chartCard = {
background: "white",
padding: "25px",
borderRadius: "20px",
boxShadow:
"0 10px 25px rgba(0,0,0,0.08)"
};

export default Dashboard;
