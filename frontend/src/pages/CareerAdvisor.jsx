import { useState } from "react";
import API from "../services/api";

function CareerAdvisor() {

  const [skills, setSkills] = useState("");
  const [role, setRole] = useState("");

  const [roadmap, setRoadmap] = useState([]);

  const generateRoadmap = async () => {

    try {

      const response = await API.post(
        "/career-advisor",
        {
          current_skills: skills,
          target_role: role
        }
      );

      const roadmapText =
        response.data.roadmap || "";

      const roadmapSteps =
        roadmapText
          .split("\n")
          .filter(
            (step) => step.trim() !== ""
          );

      setRoadmap(roadmapSteps);

    } catch (error) {

      console.log(error);

      alert(
        "Failed to Generate Roadmap"
      );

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
        🧠 AI Career Advisor
      </h1>

      <p>
        Generate your personalized learning roadmap.
      </p>

      <input
        type="text"
        placeholder="Current Skills (Python, SQL, Excel)"
        value={skills}
        onChange={(e) =>
          setSkills(e.target.value)
        }
        style={inputStyle}
      />

      <br /><br />

      <input
        type="text"
        placeholder="Target Role (Data Analyst)"
        value={role}
        onChange={(e) =>
          setRole(e.target.value)
        }
        style={inputStyle}
      />

      <br /><br />

      <button
        onClick={generateRoadmap}
        style={buttonStyle}
      >
        Generate Roadmap
      </button>

      {roadmap.length > 0 && (

        <div
          style={{
            marginTop: "40px"
          }}
        >

          <h2>
            🎯 Your Learning Path
          </h2>

          {roadmap.map(
            (step, index) => (

              <div
                key={index}
                style={{
                  background: "white",
                  padding: "20px",
                  marginBottom: "15px",
                  borderRadius: "15px",
                  boxShadow:
                    "0 0 10px rgba(0,0,0,0.1)"
                }}
              >

                <h3>
                  Step {index + 1}
                </h3>

                <p>
                  {step}
                </p>

              </div>

            )
          )}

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

export default CareerAdvisor;