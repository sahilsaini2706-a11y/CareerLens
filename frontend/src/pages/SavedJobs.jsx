import { useEffect, useState } from "react";
import API from "../services/api";

function SavedJobs() {

  const [savedJobs, setSavedJobs] = useState([]);

  useEffect(() => {

    const loadSavedJobs = async () => {

      try {

        const response =
          await API.get("/saved-jobs");

        setSavedJobs(response.data);

      } catch (error) {

        console.log(error);

      }

    };

    loadSavedJobs();

  }, []);

  return (

    <div style={{ padding:"30px" }}>

      <h1>Saved Jobs</h1>

      {savedJobs.map((job) => (

        <div
          key={job.id}
          style={{
            background:"white",
            padding:"15px",
            marginBottom:"10px",
            borderRadius:"10px",
            boxShadow:
              "0 0 10px rgba(0,0,0,0.1)"
          }}
        >

          <h3>
            Saved Job ID:
            {" "}
            {job.job_id}
          </h3>

        </div>

      ))}

    </div>

  );
}

export default SavedJobs;