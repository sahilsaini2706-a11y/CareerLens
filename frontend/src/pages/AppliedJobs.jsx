import { useEffect, useState } from "react";
import API from "../services/api";

function AppliedJobs() {

  const [appliedJobs, setAppliedJobs] = useState([]);

  useEffect(() => {

    const loadAppliedJobs = async () => {

      try {

        const response =
          await API.get("/applied-jobs");

        setAppliedJobs(response.data);

      } catch (error) {

        console.log(error);

      }

    };

    loadAppliedJobs();

  }, []);

  return (

    <div
      style={{
        padding:"30px",
        background:"#f3f4f6",
        minHeight:"100vh"
      }}
    >

      <h1>Applied Jobs Tracker</h1>

      {appliedJobs.map((job) => (

        <div
          key={job.id}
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
            Job ID: {job.job_id}
          </h3>

          <p>
            Status:
            {" "}
            <strong>
              {job.status}
            </strong>
          </p>

        </div>

      ))}

    </div>

  );
}

export default AppliedJobs;