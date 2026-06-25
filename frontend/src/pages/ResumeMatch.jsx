import { useState } from "react";
import { matchResume } from "../services/api";

function ResumeMatch() {

  const [resumeSkills,
    setResumeSkills] =
    useState("");

  const [jobSkills,
    setJobSkills] =
    useState("");

  const [result,
    setResult] =
    useState(null);

  const handleMatch =
    async () => {

      const response =
        await matchResume({

          resume_skills:
            resumeSkills
              .split(","),

          job_skills:
            jobSkills
              .split(",")

        });

      setResult(
        response.data
      );

    };

  return (

    <div
      style={{
        padding:"40px"
      }}
    >

      <h1>
        AI Resume Match Score
      </h1>

      <textarea
        placeholder="Resume Skills"
        rows={5}
        style={{
          width:"100%"
        }}
        onChange={(e)=>
          setResumeSkills(
            e.target.value
          )
        }
      />

      <br/><br/>

      <textarea
        placeholder="Job Skills"
        rows={5}
        style={{
          width:"100%"
        }}
        onChange={(e)=>
          setJobSkills(
            e.target.value
          )
        }
      />

      <br/><br/>

      <button
        onClick={
          handleMatch
        }
      >
        Analyze Match
      </button>

      {result && (

        <div
          style={{
            marginTop:"30px"
          }}
        >

          <h2>
            Match Score:
            {result.score}%
          </h2>

          <h3>
            Matched Skills
          </h3>

          <ul>
            {result.matched.map(
              (skill,index)=>
                <li key={index}>
                  {skill}
                </li>
            )}
          </ul>

          <h3>
            Missing Skills
          </h3>

          <ul>
            {result.missing.map(
              (skill,index)=>
                <li key={index}>
                  {skill}
                </li>
            )}
          </ul>

        </div>

      )}

    </div>

  );

}

export default ResumeMatch;