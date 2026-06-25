import { useState } from "react";
import API from "../services/api";

function CoverLetter() {

  const [name, setName] = useState("");
  const [skills, setSkills] = useState("");
  const [role, setRole] = useState("");

  const [letter, setLetter] = useState("");

  const generateLetter = async () => {

    try {

      const response = await API.post(
        "/cover-letter",
        {
          name,
          skills,
          role
        }
      );

      setLetter(
        response.data.cover_letter
      );

    } catch (error) {

      console.log(error);

      alert(
        "Failed to Generate Cover Letter"
      );

    }

  };

  return (

    <div
      style={{
        padding:"40px",
        background:"#f3f4f6",
        minHeight:"100vh"
      }}
    >

      <h1>
        📄 AI Cover Letter Generator
      </h1>

      <p>
        Generate professional cover letters using AI.
      </p>

      <input
        type="text"
        placeholder="Your Name"
        value={name}
        onChange={(e)=>
          setName(e.target.value)
        }
        style={inputStyle}
      />

      <br /><br />

      <input
        type="text"
        placeholder="Your Skills"
        value={skills}
        onChange={(e)=>
          setSkills(e.target.value)
        }
        style={inputStyle}
      />

      <br /><br />

      <input
        type="text"
        placeholder="Target Role"
        value={role}
        onChange={(e)=>
          setRole(e.target.value)
        }
        style={inputStyle}
      />

      <br /><br />

      <button
        onClick={generateLetter}
        style={buttonStyle}
      >
        Generate Cover Letter
      </button>

      {letter && (

        <div
          style={{
            marginTop:"30px",
            background:"white",
            padding:"25px",
            borderRadius:"15px",
            boxShadow:
              "0 0 10px rgba(0,0,0,0.1)"
          }}
        >

          <h2>
            Generated Cover Letter
          </h2>

          <pre
            style={{
              whiteSpace:"pre-wrap",
              fontFamily:"inherit",
              lineHeight:"1.7"
            }}
          >
            {letter}
          </pre>

        </div>

      )}

    </div>

  );

}

const inputStyle = {
  width:"100%",
  padding:"12px",
  borderRadius:"10px",
  border:"1px solid #d1d5db"
};

const buttonStyle = {
  background:"#2563eb",
  color:"white",
  border:"none",
  padding:"12px 20px",
  borderRadius:"10px",
  cursor:"pointer"
};

export default CoverLetter;