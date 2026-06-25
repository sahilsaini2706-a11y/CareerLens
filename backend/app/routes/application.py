from fastapi import APIRouter
from fastapi import Depends

from sqlalchemy.orm import Session

from app.database import get_db
from app.models import Application

router = APIRouter(
    prefix="/applications",
    tags=["Applications"]
)


@router.post("/")
def create_application(
    data: dict,
    db: Session = Depends(get_db)
):

    application = Application(
        job_title=data["job_title"],
        company=data["company"],
        status="Applied"
    )

    db.add(application)

    db.commit()

    db.refresh(application)

    return application


@router.get("/")
def get_applications(
    db: Session = Depends(get_db)
):

    return db.query(
        Application
    ).all()


@router.put("/{application_id}")
def update_status(
    application_id: int,
    data: dict,
    db: Session = Depends(get_db)
):

    application = db.query(
        Application
    ).filter(
        Application.id == application_id
    ).first()

    if application:

        application.status = data["status"]

        db.commit()

        db.refresh(application)

    return application