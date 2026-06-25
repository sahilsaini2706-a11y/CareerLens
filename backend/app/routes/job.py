from fastapi import APIRouter
from fastapi import Depends

from sqlalchemy.orm import Session

from app.database import get_db

from app.models import Job

from app.schemas import JobCreate

from sqlalchemy import func
from fastapi import Query

router = APIRouter(
    prefix="/jobs",
    tags=["Jobs"]
)


@router.post("/")
def create_job(
    job: JobCreate,
    db: Session = Depends(get_db)
):

    new_job = Job(**job.dict())

    db.add(new_job)

    db.commit()

    db.refresh(new_job)

    return new_job


@router.get("/")
def get_jobs(
    db: Session = Depends(get_db)
):

    return db.query(Job).all()

@router.get("/count")
def total_jobs(
    db: Session = Depends(get_db)
):

    return {
        "total_jobs":
        db.query(Job).count()
    }

@router.get("/average-salary")
def average_salary(
    db: Session = Depends(get_db)
):

    avg_salary = db.query(
        func.avg(Job.salary)
    ).scalar()

    return {
        "average_salary":
        avg_salary
    }

@router.get("/locations")
def locations(
    db: Session = Depends(get_db)
):

    jobs = db.query(Job).all()

    result = {}

    for job in jobs:

        result[job.location] = (
            result.get(
                job.location,
                0
            ) + 1
        )

    return result

@router.get("/top-skills")
def top_skills(
    db: Session = Depends(get_db)
):

    jobs = db.query(Job).all()

    skill_count = {}

    for job in jobs:

        skills = job.skills.split(",")

        for skill in skills:

            skill = skill.strip()

            skill_count[skill] = (
                skill_count.get(
                    skill,
                    0
                ) + 1
            )

    return skill_count

@router.get("/search")
def search_jobs(
    keyword: str = Query(""),
    db: Session = Depends(get_db)
):

    jobs = db.query(Job).all()

    result = []

    for job in jobs:

        if (
            keyword.lower() in job.title.lower()
            or keyword.lower() in job.company.lower()
            or keyword.lower() in job.skills.lower()
        ):
            result.append(job)

    return result

@router.get("/recommend")
def recommend_jobs(
    skills: str,
    db: Session = Depends(get_db)
):

    user_skills = [
        skill.strip().lower()
        for skill in skills.split(",")
    ]

    jobs = db.query(Job).all()

    recommendations = []

    for job in jobs:

        job_skills = [
            skill.strip().lower()
            for skill in job.skills.split(",")
        ]

        score = len(
            set(user_skills)
            &
            set(job_skills)
        )

        if score > 0:

            recommendations.append({
                "job": job,
                "score": score
            })

    recommendations.sort(
        key=lambda x: x["score"],
        reverse=True
    )

    return recommendations