import { useEffect, useState } from "react";
import API from "../services/api";

function Jobs() {

  const [jobs, setJobs] = useState([]);

  const [search, setSearch] = useState("");
  const [salaryFilter, setSalaryFilter] = useState("");

  const [selectedSkills, setSelectedSkills] = useState([]);
  const [selectedLocations, setSelectedLocations] = useState([]);
  const [selectedExperiences, setSelectedExperiences] = useState([]);

  const [showSkills, setShowSkills] = useState(false);
  const [showLocations, setShowLocations] = useState(false);
  const [showExperiences, setShowExperiences] = useState(false);
  const [expandedJob, setExpandedJob] = useState(null);

  useEffect(() => {

    const loadJobs = async () => {

      try {

        const response = await API.get("/jobs");

        setJobs(response.data);

      } catch (error) {

        console.log("Error loading jobs:", error);

      }

    };

    loadJobs();

  }, []);

  const analyzeJob = (job) => {

  console.log("Selected Job:", job);

  alert(
    `Skills: ${job.skills}`
  );

};

  const skillOptions = [
    ...new Set(
      jobs.flatMap((job) =>
        job.skills
          ? job.skills
              .split(",")
              .map((skill) => skill.trim())
          : []
      )
    )
  ];

  const locationOptions = [
    ...new Set(
      jobs.map((job) => job.location)
    )
  ];

  const experienceOptions = [
    ...new Set(
      jobs.map((job) => job.experience)
    )
  ];

  const toggleSkill = (skill) => {

    if (selectedSkills.includes(skill)) {

      setSelectedSkills(
        selectedSkills.filter(
          (s) => s !== skill
        )
      );

    } else {

      setSelectedSkills([
        ...selectedSkills,
        skill
      ]);

    }

  };

  const toggleLocation = (location) => {

    if (selectedLocations.includes(location)) {

      setSelectedLocations(
        selectedLocations.filter(
          (l) => l !== location
        )
      );

    } else {

      setSelectedLocations([
        ...selectedLocations,
        location
      ]);

    }

  };

  const toggleExperience = (experience) => {

    if (selectedExperiences.includes(experience)) {

      setSelectedExperiences(
        selectedExperiences.filter(
          (e) => e !== experience
        )
      );

    } else {

      setSelectedExperiences([
        ...selectedExperiences,
        experience
      ]);

    }

  };

  const clearFilters = () => {

    setSearch("");
    setSalaryFilter("");

    setSelectedSkills([]);
    setSelectedLocations([]);
    setSelectedExperiences([]);

  };

  const filteredJobs = jobs.filter((job) => {

    const searchMatch =
      job.title?.toLowerCase().includes(search.toLowerCase()) ||
      job.company?.toLowerCase().includes(search.toLowerCase()) ||
      job.skills?.toLowerCase().includes(search.toLowerCase());

    const skillMatch =
      selectedSkills.length === 0 ||
      selectedSkills.some((skill) =>
        job.skills?.toLowerCase().includes(
          skill.toLowerCase()
        )
      );

    const locationMatch =
      selectedLocations.length === 0 ||
      selectedLocations.includes(job.location);

    const experienceMatch =
      selectedExperiences.length === 0 ||
      selectedExperiences.includes(job.experience);

    const salaryMatch =
      salaryFilter === "" ||
      Number(job.salary) >= Number(salaryFilter);

    return (
      searchMatch &&
      skillMatch &&
      locationMatch &&
      experienceMatch &&
      salaryMatch
    );

  });

  return (

    <div
      style={{
        padding: "30px",
        background: "#f3f4f6",
        minHeight: "100vh"
      }}
    >

      <h1>Available Jobs</h1>

      <input
        type="text"
        placeholder="Search jobs..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        style={{
          width: "100%",
          padding: "12px",
          borderRadius: "8px",
          border: "1px solid #ccc",
          marginBottom: "20px"
        }}
      />

      <div
        style={{
          display: "flex",
          gap: "15px",
          marginBottom: "20px",
          flexWrap: "wrap"
        }}
      >

        <button
          onClick={() =>
            setShowSkills(!showSkills)
          }
        >
          Skills ▼
        </button>

        <button
          onClick={() =>
            setShowLocations(!showLocations)
          }
        >
          Locations ▼
        </button>

        <button
          onClick={() =>
            setShowExperiences(!showExperiences)
          }
        >
          Experience ▼
        </button>

      </div>

      {showSkills && (

        <div style={filterBox}>

          <h4>Skills</h4>

          {skillOptions.map((skill) => (

            <label
              key={skill}
              style={labelStyle}
            >

              <input
                type="checkbox"
                checked={selectedSkills.includes(skill)}
                onChange={() =>
                  toggleSkill(skill)
                }
              />

              {" "}
              {skill}

            </label>

          ))}

        </div>

      )}

      {showLocations && (

        <div style={filterBox}>

          <h4>Locations</h4>

          {locationOptions.map((location) => (

            <label
              key={location}
              style={labelStyle}
            >

              <input
                type="checkbox"
                checked={selectedLocations.includes(location)}
                onChange={() =>
                  toggleLocation(location)
                }
              />

              {" "}
              {location}

            </label>

          ))}

        </div>

      )}

      {showExperiences && (

        <div style={filterBox}>

          <h4>Experience</h4>

          {experienceOptions.map((experience) => (

            <label
              key={experience}
              style={labelStyle}
            >

              <input
                type="checkbox"
                checked={selectedExperiences.includes(experience)}
                onChange={() =>
                  toggleExperience(experience)
                }
              />

              {" "}
              {experience}

            </label>

          ))}

        </div>

      )}

      <div
        style={{
          marginTop: "20px",
          marginBottom: "20px"
        }}
      >

        <input
          type="number"
          placeholder="Minimum Salary"
          value={salaryFilter}
          onChange={(e) =>
            setSalaryFilter(e.target.value)
          }
          style={{
            padding: "10px",
            borderRadius: "8px",
            border: "1px solid #ccc",
            marginRight: "10px"
          }}
        />

        <button
          onClick={clearFilters}
          style={{
            background: "#dc2626",
            color: "white",
            border: "none",
            padding: "10px 15px",
            borderRadius: "8px",
            cursor: "pointer"
          }}
        >
          Clear Filters
        </button>

      </div>

      <h3>
        Results Found: {filteredJobs.length}
      </h3>

      {filteredJobs.map((job) => (

        <div
          key={job.id}
          style={{
            background: "white",
            padding: "20px",
            marginBottom: "15px",
            borderRadius: "10px",
            boxShadow:
              "0 0 10px rgba(0,0,0,0.1)"
          }}
        >

          <h2>{job.title}</h2>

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
          <button
  onClick={() =>
    setExpandedJob(
      expandedJob === job.id
        ? null
        : job.id
    )
  }
  style={{
    background:"#2563eb",
    color:"white",
    border:"none",
    padding:"8px 12px",
    borderRadius:"8px",
    cursor:"pointer",
    marginTop:"10px",
    marginBottom:"10px"
  }}
>
  {expandedJob === job.id
    ? "Hide Description"
    : "View Description"}
</button>

{expandedJob === job.id && (

  <div
    style={{
      background:"#f9fafb",
      padding:"15px",
      borderRadius:"8px",
      marginBottom:"15px",
      border:"1px solid #e5e7eb",
      maxHeight:"250px",
      overflowY:"auto"
    }}
  >

    <strong>
      Job Description
    </strong>

    <p
      style={{
        marginTop:"10px",
        lineHeight:"1.6"
      }}
    >
      {job.description ||
        "No description available"}
    </p>

  </div>

)}

          <div
  style={{
    display:"flex",
    gap:"10px",
    marginTop:"10px"
  }}
>

  <button
    onClick={async () => {

      try {

        await API.post(
          `/saved-jobs/${job.id}`
        );

        alert("Job Saved Successfully");

      } catch (error) {

        console.log(error);

        alert("Failed to Save Job");

      }

    }}
    style={{
      background:"#2563eb",
      color:"white",
      border:"none",
      padding:"10px 15px",
      borderRadius:"8px",
      cursor:"pointer"
    }}
  >
    ⭐ Save Job
  </button>

  <div
  style={{
    display:"flex",
    gap:"10px",
    marginTop:"15px"
  }}
>

  <button
    onClick={async () => {

      try {

        await API.post(
          `/applied-jobs/${job.id}`
        );

        alert(
          "Applied Successfully"
        );

      } catch (error) {

        console.log(error);

        alert(
          "Application Failed"
        );

      }

    }}
    style={{
      background:"#16a34a",
      color:"white",
      border:"none",
      padding:"10px 15px",
      borderRadius:"8px",
      cursor:"pointer"
    }}
  >
    Apply Now
  </button>

  <button
    onClick={() => analyzeJob(job)}
    style={{
      background:"#7c3aed",
      color:"white",
      border:"none",
      padding:"10px 15px",
      borderRadius:"8px",
      cursor:"pointer"
    }}
  >
    🤖 Match Resume
  </button>

</div>

{job.url && (

  <a
    href={job.url}
    target="_blank"
    rel="noreferrer"
    style={{
      textDecoration:"none"
    }}
  >

    <button
      style={{
        background:"#9333ea",
        color:"white",
        border:"none",
        padding:"10px 15px",
        borderRadius:"8px",
        cursor:"pointer",
        marginLeft:"10px"
      }}
    >
      🔗 Original Job
    </button>

  </a>

)}

</div>
        </div>

      ))}

    </div>

  );
}

const filterBox = {
  background: "white",
  padding: "15px",
  borderRadius: "10px",
  marginBottom: "15px",
  boxShadow: "0 0 5px rgba(0,0,0,0.1)"
};

const labelStyle = {
  display: "block",
  marginBottom: "8px"
};

export default Jobs;