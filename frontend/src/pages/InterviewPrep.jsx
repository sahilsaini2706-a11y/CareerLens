import { useState } from "react";
import API from "../services/api";

function InterviewPrep() {

  const [role, setRole] = useState("");
  const [experience, setExperience] = useState("");

  const [result, setResult] = useState("");

  const generateInterviewPrep = async () => {

    try {

      const response = await API.post(
        "/interview-prep",
        {
          role,
          experience
        }
      );

      setResult(response.data.result);

    } catch (error) {

      console.log(error);

      alert("Failed to Generate Interview Preparation");

    }

  };

  return (

    <div
      style={{
        padding: "40px",
        background: "#f3f4f6",
        minHeight: "100vh"
      }}
    >

      <h1>
        🎤 AI Interview Preparation
      </h1>

      <p>
        Generate role-specific interview questions,
        answers and preparation tips.
      </p>

      <input
        type="text"
        placeholder="Target Role (e.g. Data Analyst)"
        value={role}
        onChange={(e) => setRole(e.target.value)}
        style={inputStyle}
      />

      <br /><br />

      <input
        type="text"
        placeholder="Experience (e.g. Fresher)"
        value={experience}
        onChange={(e) => setExperience(e.target.value)}
        style={inputStyle}
      />

      <br /><br />

      <button
        onClick={generateInterviewPrep}
        style={buttonStyle}
      >
        Generate Interview Questions
      </button>

      {result && (

        <div
          style={{
            marginTop: "30px",
            background: "white",
            padding: "25px",
            borderRadius: "15px",
            boxShadow: "0 0 10px rgba(0,0,0,0.1)"
          }}
        >

          <h2>
            📚 Interview Preparation Report
          </h2>

          <pre
            style={{
              whiteSpace: "pre-wrap",
              fontFamily: "inherit",
              lineHeight: "1.7"
            }}
          >
            {result}
          </pre>

        </div>

      )}

    </div>

  );

}

const inputStyle = {
  width: "100%",
  padding: "12px",
  borderRadius: "10px",
  border: "1px solid #d1d5db"
};

const buttonStyle = {
  background: "#2563eb",
  color: "white",
  border: "none",
  padding: "12px 20px",
  borderRadius: "10px",
  cursor: "pointer"
};

export default InterviewPrep;