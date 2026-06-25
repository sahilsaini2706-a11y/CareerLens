from fastapi import APIRouter
from app.database import SessionLocal
from app.models import Job

import requests

router = APIRouter(
    prefix="/sync",
    tags=["Job Sync"]
)

APP_ID = "4dca0a04"
APP_KEY = "2a9aefad9ba54edbd913bc1e0dca143c"


@router.post("/jobs")
def sync_jobs():

    url = (
        f"https://api.adzuna.com/v1/api/jobs/in/search/1"
        f"?app_id={APP_ID}"
        f"&app_key={APP_KEY}"
        f"&results_per_page=50"
        f"&what=software"
    )

    response = requests.get(url)

    data = response.json()

    db = SessionLocal()

    added = 0

    for item in data.get("results", []):

        title = item.get("title")

        company = (
            item.get("company", {})
            .get("display_name", "")
        )

        location = (
            item.get("location", {})
            .get("display_name", "")
        )

        salary = (
            item.get("salary_min")
            or 0
        )

        description = item.get(
            "description",
            ""
        )
        url = item.get(
            "redirect_url",
            ""
        )

        job = Job(
            title=title,
            company=company,
            location=location,
            salary=int(salary) if salary else 0,
            experience="Not Specified",
            skills="Python,SQL",
            description=description,
            url=url
        )

        db.add(job)

        added += 1

    db.commit()

    db.close()

    return {
        "jobs_added": added
    }