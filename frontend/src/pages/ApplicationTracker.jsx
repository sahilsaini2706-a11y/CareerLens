import { useEffect, useState } from "react";
import API from "../services/api";

function ApplicationTracker() {

  const [applications, setApplications] = useState([]);

  useEffect(() => {

    loadApplications();

  }, []);

  const loadApplications = async () => {

    try {

      const response =
        await API.get("/applications");

      setApplications(
        response.data
      );

    } catch (error) {

      console.log(error);

    }

  };

  const updateStatus = async (
    id,
    status
  ) => {

    try {

      await API.put(
        `/applications/${id}`,
        { status }
      );

      loadApplications();

    } catch (error) {

      console.log(error);

    }

  };

  return (

    <div
      style={{
        padding:"30px"
      }}
    >

      <h1>
        📋 Application Tracker
      </h1>

      {applications.map(
        (app) => (

          <div
            key={app.id}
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
              {app.job_title}
            </h3>

            <p>
              {app.company}
            </p>

            <p>
              Status:
              {" "}
              <strong>
                {app.status}
              </strong>
            </p>

            <select
              value={app.status}
              onChange={(e) =>
                updateStatus(
                  app.id,
                  e.target.value
                )
              }
            >

              <option>
                Applied
              </option>

              <option>
                Interview Scheduled
              </option>

              <option>
                Rejected
              </option>

              <option>
                Offer Received
              </option>

            </select>

          </div>

        )
      )}

    </div>

  );

}

export default ApplicationTracker;
