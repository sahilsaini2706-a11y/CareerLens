import { useState } from "react";

function Profile() {

  const profile = {

    name: "Sahil Saini",

    email: "sahilsaini2706@gmail.com",

    skills: [
      "Python",
      "C++",
      "SQL",
      "React",
      "FastAPI"
    ],

    projects: [
      "CareerLens",
      "Tic-Tac-Toe AI",
      "CNN Image Classifier"
    ],

    resumeScore: 82,

    savedJobs: 8,

    appliedJobs: 12

  };

  const completion =
    Math.min(
      (
        (profile.skills.length > 0 ? 20 : 0) +
        (profile.projects.length > 0 ? 20 : 0) +
        (profile.resumeScore > 0 ? 20 : 0) +
        (profile.savedJobs > 0 ? 20 : 0) +
        (profile.appliedJobs > 0 ? 20 : 0)
      ),
      100
    );

  return (

    <div
      style={{
        padding:"30px",
        background:"#f3f4f6",
        minHeight:"100vh"
      }}
    >

      <h1>
        👤 Profile Dashboard
      </h1>

      <div
        style={{
          background:"white",
          padding:"25px",
          borderRadius:"10px",
          marginTop:"20px",
          boxShadow:
            "0 0 10px rgba(0,0,0,0.1)"
        }}
      >

        <h2>
          {profile.name}
        </h2>

        <p>
          {profile.email}
        </p>

        <h3>
          Profile Completion
        </h3>

        <div
          style={{
            background:"#e5e7eb",
            height:"25px",
            borderRadius:"20px",
            overflow:"hidden"
          }}
        >

          <div
            style={{
              width:`${completion}%`,
              background:"#16a34a",
              height:"25px"
            }}
          />

        </div>

        <h3
          style={{
            marginTop:"10px"
          }}
        >
          {completion}%
        </h3>

      </div>

      <div
        style={{
          display:"grid",
          gridTemplateColumns:
            "repeat(4,1fr)",
          gap:"20px",
          marginTop:"30px"
        }}
      >

        <div style={card}>
          <h3>Resume Score</h3>
          <h1>{profile.resumeScore}</h1>
        </div>

        <div style={card}>
          <h3>Saved Jobs</h3>
          <h1>{profile.savedJobs}</h1>
        </div>

        <div style={card}>
          <h3>Applied Jobs</h3>
          <h1>{profile.appliedJobs}</h1>
        </div>

        <div style={card}>
          <h3>Skills</h3>
          <h1>{profile.skills.length}</h1>
        </div>

      </div>

      <div
        style={{
          display:"grid",
          gridTemplateColumns:"1fr 1fr",
          gap:"20px",
          marginTop:"30px"
        }}
      >

        <div style={sectionCard}>

          <h2>
            Skills
          </h2>

          {profile.skills.map(
            (skill,index) => (

              <span
                key={index}
                style={{
                  background:"#2563eb",
                  color:"white",
                  padding:"6px 12px",
                  borderRadius:"15px",
                  marginRight:"8px",
                  display:"inline-block",
                  marginBottom:"8px"
                }}
              >
                {skill}
              </span>

            )
          )}

        </div>

        <div style={sectionCard}>

          <h2>
            Projects
          </h2>

          {profile.projects.map(
            (project,index) => (

              <p key={index}>
                🚀 {project}
              </p>

            )
          )}

        </div>

      </div>

    </div>

  );
}

const card = {

  background:"white",

  padding:"20px",

  borderRadius:"10px",

  textAlign:"center",

  boxShadow:
    "0 0 10px rgba(0,0,0,0.1)"
};

const sectionCard = {

  background:"white",

  padding:"20px",

  borderRadius:"10px",

  boxShadow:
    "0 0 10px rgba(0,0,0,0.1)"
};

export default Profile;