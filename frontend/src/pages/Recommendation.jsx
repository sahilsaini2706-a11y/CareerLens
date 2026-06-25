import { useState } from "react";
import API from "../services/api";

function Recommendations() {

  const [skills, setSkills] = useState("");
  const [recommendations, setRecommendations] = useState([]);

  const getRecommendations = async () => {

    try {

      const response = await API.get(
        `/jobs/recommend?skills=${skills}`
      );

      setRecommendations(response.data);

    } catch (error) {

      console.log(error);

    }

  };

  return (

    <div
      style={{
        padding: "30px",
        background: "#f3f4f6",
        minHeight: "100vh"
      }}
    >

      <h1>AI Job Recommendations</h1>

      <input
        type="text"
        placeholder="Enter skills (Python, SQL, AWS)"
        value={skills}
        onChange={(e) => setSkills(e.target.value)}
        style={{
          width: "100%",
          padding: "12px",
          marginTop: "20px",
          borderRadius: "8px",
          border: "1px solid #ccc"
        }}
      />

      <button
        onClick={getRecommendations}
        style={{
          marginTop: "15px",
          padding: "12px 20px",
          background: "#2563eb",
          color: "white",
          border: "none",
          borderRadius: "8px",
          cursor: "pointer"
        }}
      >
        Get Recommendations
      </button>

      <div style={{ marginTop: "30px" }}>

        {recommendations.map((item, index) => (

          <div
            key={index}
            style={{
              background: "white",
              padding: "20px",
              marginBottom: "15px",
              borderRadius: "10px",
              boxShadow: "0 0 10px rgba(0,0,0,0.1)"
            }}
          >

            <h2>{item.job.title}</h2>

            <p>
              <strong>Company:</strong> {item.job.company}
            </p>

            <p>
              <strong>Location:</strong> {item.job.location}
            </p>

            <p>
              <strong>Salary:</strong> ₹{item.job.salary}
            </p>

            <p>
              <strong>Skills:</strong> {item.job.skills}
            </p>

            <p>
              <strong>Match Score:</strong> {item.score}
            </p>

          </div>

        ))}

      </div>

    </div>

  );
}

export default Recommendations;