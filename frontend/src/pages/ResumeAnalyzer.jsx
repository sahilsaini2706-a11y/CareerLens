import { useState } from "react";
import API from "../services/api";

function ResumeAnalyzer() {

  const [file, setFile] = useState(null);
  const [skills, setSkills] = useState([]);
  const [matches, setMatches] = useState([]);
  const [loading, setLoading] = useState(false);
  const [resumeScore, setResumeScore] = useState(0);
const [skillScore, setSkillScore] = useState(0);
const [projectScore, setProjectScore] = useState(0);
const [experienceScore, setExperienceScore] = useState(0);
const [educationScore, setEducationScore] = useState(0);
const [suggestions, setSuggestions] = useState([]);
const [skillGap, setSkillGap] = useState([]);

  const handleUpload = async () => {

    if (!file) {

      alert("Please select a resume");

      return;
    }

    const formData = new FormData();

    formData.append(
      "file",
      file
    );

    try {

      setLoading(true);

      const response = await API.post(
        "/resume/upload",
        formData,
        {
          headers: {
            "Content-Type":
              "multipart/form-data"
          }
        }
      );

      setResumeScore(response.data.resume_score);

setSkillScore(response.data.skill_score);

setProjectScore(response.data.project_score);

setExperienceScore(
  response.data.experience_score
);

setEducationScore(
  response.data.education_score
);

setSkills(response.data.skills);

setMatches(response.data.matches);

const gapFormData = new FormData();

gapFormData.append(
  "file",
  file
);

const gapResponse =
  await API.post(
    "/resume/skill-gap",
    gapFormData,
    {
      headers:{
        "Content-Type":
        "multipart/form-data"
      }
    }
  );

setSkillGap(
  gapResponse.data.skill_gap
);

setSuggestions(
  response.data.suggestions || []
);

    } catch (error) {

      console.log(error);

      alert(
        "Resume Analysis Failed"
      );

    } finally {

      setLoading(false);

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

      <h1>📄 Resume Analyzer</h1>

      <div
        style={{
          background: "white",
          padding: "20px",
          borderRadius: "10px",
          boxShadow:
            "0 0 10px rgba(0,0,0,0.1)"
        }}
      >

        <input
          type="file"
          accept=".pdf"
          onChange={(e) =>
            setFile(
              e.target.files[0]
            )
          }
        />

        <br />
        <br />

        <div
  style={{
    marginTop:"15px"
  }}
>

  <button
    onClick={handleUpload}
    style={{
      background:"#2563eb",
      color:"white",
      border:"none",
      padding:"10px 20px",
      borderRadius:"8px",
      cursor:"pointer"
    }}
  >
    Analyze Resume
  </button>

  <button
    onClick={async () => {

      if (!file) {

        alert(
          "Select a Resume First"
        );

        return;

      }

      try {

        const formData =
          new FormData();

        formData.append(
          "file",
          file
        );

        const response =
          await API.post(
            "/resume/report",
            formData,
            {
              responseType:"blob",
              headers:{
                "Content-Type":
                "multipart/form-data"
              }
            }
          );

        const url =
          window.URL.createObjectURL(
            new Blob(
              [response.data]
            )
          );

        const link =
          document.createElement("a");

        link.href = url;

        link.setAttribute(
          "download",
          "CareerLens_Report.pdf"
        );

        document.body.appendChild(
          link
        );

        link.click();

      } catch (error) {

        console.log(error);

        alert(
          "Failed to Generate Report"
        );

      }

    }}
    style={{
      background:"#16a34a",
      color:"white",
      border:"none",
      padding:"10px 20px",
      borderRadius:"8px",
      cursor:"pointer",
      marginLeft:"10px"
    }}
  >
    📥 Download Report
  </button>

</div>

      </div>

      {loading && (

        <h3
          style={{
            marginTop:"20px"
          }}
        >
          Analyzing Resume...
        </h3>

      )}

      {resumeScore > 0 && (

  <div
    style={{
      marginTop:"30px",
      background:"white",
      padding:"25px",
      borderRadius:"10px",
      boxShadow:"0 0 10px rgba(0,0,0,0.1)"
    }}
  >

    <h2>📊 Resume Score</h2>

    <h1
      style={{
        color:"#2563eb",
        fontSize:"48px"
      }}
    >
      {resumeScore}/100
    </h1>

    <div
      style={{
        display:"grid",
        gridTemplateColumns:"repeat(4,1fr)",
        gap:"15px",
        marginTop:"20px"
      }}
    >

      <div
        style={{
          background:"#eff6ff",
          padding:"15px",
          borderRadius:"10px"
        }}
      >
        <h4>Skills</h4>
        <h2>{skillScore}/40</h2>
      </div>

      <div
        style={{
          background:"#ecfdf5",
          padding:"15px",
          borderRadius:"10px"
        }}
      >
        <h4>Projects</h4>
        <h2>{projectScore}/20</h2>
      </div>

      <div
        style={{
          background:"#fef3c7",
          padding:"15px",
          borderRadius:"10px"
        }}
      >
        <h4>Experience</h4>
        <h2>{experienceScore}/20</h2>
      </div>

      <div
        style={{
          background:"#f3e8ff",
          padding:"15px",
          borderRadius:"10px"
        }}
      >
        <h4>Education</h4>
        <h2>{educationScore}/20</h2>
      </div>

    </div>

  </div>

)}

      {skills.length > 0 && (

        <div
          style={{
            marginTop:"30px",
            background:"white",
            padding:"20px",
            borderRadius:"10px",
            boxShadow:
              "0 0 10px rgba(0,0,0,0.1)"
          }}
        >

          <h2>Extracted Skills</h2>

          <div
            style={{
              display:"flex",
              flexWrap:"wrap",
              gap:"10px"
            }}
          >

            {skills.map(
              (skill,index) => (

                <div
                  key={index}
                  style={{
                    background:"#2563eb",
                    color:"white",
                    padding:"8px 15px",
                    borderRadius:"20px"
                  }}
                >
                  {skill}
                </div>

              )
            )}

          </div>

          <h3
            style={{
              marginTop:"20px"
            }}
          >
            Skills Found: {skills.length}
          </h3>

        </div>

      )}

            {matches.length > 0 && (

  <div
    style={{
      marginTop:"30px"
    }}
  >

    <h2>🎯 Top Job Matches</h2>

    {matches.map(
      (job,index) => (

        <div
          key={index}
          style={{
            background:"white",
            padding:"20px",
            marginBottom:"15px",
            borderRadius:"10px",
            boxShadow:
              "0 0 10px rgba(0,0,0,0.1)"
          }}
        >

          <h3>
            {job.title}
          </h3>

          <p>
            <strong>Company:</strong> {job.company}
          </p>

          <p>
            <strong>Location:</strong> {job.location}
          </p>

          <p>
            <strong>Salary:</strong> ₹{job.salary}
          </p>

          <p>
            <strong>Experience:</strong> {job.experience}
          </p>

          <p>
            <strong>Match Score:</strong> {job.score}%
          </p>

          <p>
            <strong>Missing Skills:</strong>
          </p>

          <div
            style={{
              display:"flex",
              flexWrap:"wrap",
              gap:"8px"
            }}
          >

            {job.missing_skills?.length > 0 ? (

              job.missing_skills.map(
                (
                  skill,
                  skillIndex
                ) => (

                  <span
                    key={skillIndex}
                    style={{
                      background:"#ef4444",
                      color:"white",
                      padding:"5px 10px",
                      borderRadius:"15px"
                    }}
                  >
                    {skill}
                  </span>

                )
              )

            ) : (

              <span
                style={{
                  background:"#16a34a",
                  color:"white",
                  padding:"5px 10px",
                  borderRadius:"15px"
                }}
              >
                Perfect Match
              </span>

            )}

          </div>

        </div>

      )
    )}

    {/* Skill Gap Analysis */}

    {skillGap.length > 0 && (

      <div
        style={{
          marginTop:"30px",
          background:"white",
          padding:"20px",
          borderRadius:"10px",
          boxShadow:
            "0 0 10px rgba(0,0,0,0.1)"
        }}
      >

        <h2>
          📈 Skill Gap Analysis
        </h2>

        {skillGap.map(
          ([skill,count],index) => (

            <div
              key={index}
              style={{
                marginBottom:"15px"
              }}
            >

              <strong>
                {skill}
              </strong>

              <div
                style={{
                  background:"#e5e7eb",
                  height:"20px",
                  borderRadius:"10px",
                  marginTop:"5px"
                }}
              >

                <div
                  style={{
                    width:`${Math.min(count * 10, 100)}%`,
                    background:"#2563eb",
                    height:"20px",
                    borderRadius:"10px"
                  }}
                />

              </div>

              <small>
                Missing in {count} jobs
              </small>

            </div>

          )
        )}

      </div>

    )}

  </div>

)}

      {suggestions.length > 0 && (

        <div
          style={{
            marginTop:"30px",
            background:"white",
            padding:"20px",
            borderRadius:"10px",
            boxShadow:
              "0 0 10px rgba(0,0,0,0.1)"
          }}
        >

          <h2>
            🚀 Resume Improvement Suggestions
          </h2>

          <p>
            Learn these skills to improve your job match score:
          </p>

          <div
            style={{
              display:"flex",
              flexWrap:"wrap",
              gap:"10px",
              marginTop:"15px"
            }}
          >

            {suggestions.map(
              (skill,index) => (

                <div
                  key={index}
                  style={{
                    background:"#f59e0b",
                    color:"white",
                    padding:"8px 15px",
                    borderRadius:"20px",
                    fontWeight:"bold"
                  }}
                >
                  {skill}
                </div>

              )
            )}

          </div>

        </div>

      )}

    </div>

  );
}

export default ResumeAnalyzer;