from fastapi import APIRouter
from fastapi import Depends

from sqlalchemy.orm import Session

from app.database import get_db

from app.models import AppliedJob

router = APIRouter(
    prefix="/applied-jobs",
    tags=["Applied Jobs"]
)


@router.post("/{job_id}")
def apply_job(
    job_id: int,
    db: Session = Depends(get_db)
):

    job = AppliedJob(
        job_id=job_id
    )

    db.add(job)

    db.commit()

    return {
        "message": "Job Applied Successfully"
    }


@router.get("/")
def get_applied_jobs(
    db: Session = Depends(get_db)
):

    return db.query(
        AppliedJob
    ).all()