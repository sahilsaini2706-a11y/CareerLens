from fastapi import APIRouter
from fastapi import Depends

from sqlalchemy.orm import Session

from app.database import get_db

from app.models import SavedJob

router = APIRouter(
    prefix="/saved-jobs",
    tags=["Saved Jobs"]
)


@router.post("/{job_id}")
def save_job(
    job_id: int,
    db: Session = Depends(get_db)
):

    saved = SavedJob(
        job_id=job_id
    )

    db.add(saved)

    db.commit()

    return {
        "message": "Job Saved"
    }


@router.get("/")
def get_saved_jobs(
    db: Session = Depends(get_db)
):

    return db.query(
        SavedJob
    ).all()