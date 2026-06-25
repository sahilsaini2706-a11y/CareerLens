from fastapi import APIRouter
from fastapi import Depends

from sqlalchemy.orm import Session
from sqlalchemy import func

from app.database import get_db
from app.models import Job

router = APIRouter(
prefix="/analytics",
tags=["Analytics"]
)

@router.get("")
def analytics(
db: Session = Depends(get_db)
):


    total_jobs = db.query(Job).count()

    companies = db.query(
        Job.company
    ).distinct().count()

    average_salary = db.query(
        func.avg(Job.salary)
    ).scalar()

    jobs = db.query(Job).all()

    skill_count = {}
    location_count = {}

    for job in jobs:

        # Skills Analytics
        if job.skills:

            skills = job.skills.split(",")

            for skill in skills:

                skill = skill.strip()

                skill_count[skill] = (
                    skill_count.get(skill, 0) + 1
                )

    # Location Analytics
    if job.location:

        location_count[job.location] = (
            location_count.get(
                job.location,
                0
            ) + 1
        )

    top_skill = "N/A"

    if skill_count:

        top_skill = max(
            skill_count,
            key=skill_count.get
        )

    top_skills = sorted(
        skill_count.items(),
        key=lambda x: x[1],
        reverse=True
    )[:5]

    top_locations = sorted(
        location_count.items(),
        key=lambda x: x[1],
        reverse=True
    )[:5]

    return {
        "total_jobs": total_jobs,
        "companies": companies,
        "average_salary": round(
            average_salary or 0,
            2
        ),
        "top_skill": top_skill,

        "top_skills": [
            {
                "skill": skill,
                "count": count
            }
            for skill, count in top_skills
        ],

        "top_locations": [
            {
                "location": location,
                "count": count
            }
            for location, count in top_locations
        ]
    }
@router.get("/top-skills")
def top_skills(db: Session = Depends(get_db)):

    jobs = db.query(Job).all()

    skill_count = {}

    for job in jobs:

        if job.skills:

            for skill in job.skills.split(","):

                skill = skill.strip()

                skill_count[skill] = (
                    skill_count.get(skill, 0) + 1
                )

    sorted_skills = sorted(
        skill_count.items(),
        key=lambda x: x[1],
        reverse=True
    )[:10]

    return [
        {
            "skill": skill,
            "count": count
        }
        for skill, count in sorted_skills
    ]

@router.get("/top-locations")
def top_locations(
    db: Session = Depends(get_db)
):

    jobs = db.query(Job).all()

    location_count = {}

    for job in jobs:

        location = job.location

        location_count[location] = (
            location_count.get(location, 0) + 1
        )

    return [
        {
            "location": location,
            "count": count
        }
        for location, count in location_count.items()
    ]
