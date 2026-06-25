from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.database import Base, engine
from app.routes.user import router as user_router
from app.routes.job import router as job_router
from app.routes.analytics import router as analytics_router
from app.routes.saved_jobs import router as saved_router
from app.routes.applied_jobs import router as applied_router
from app.routes.resume import router as resume_router
from app.routes.application import (
    router as application_router
)
from app.routes import job_sync
from app.routes import resume_match
from app.routes import career_advisor
from app.routes import interview_prep
from app.routes import cover_letter

app = FastAPI(
    title="CareerLens API"
)

# CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Create database tables
Base.metadata.create_all(
    bind=engine
)

# Routers
app.include_router(user_router)
app.include_router(job_router)
app.include_router(analytics_router)
app.include_router(saved_router)
app.include_router(applied_router)
app.include_router(resume_router)
app.include_router(
    application_router
)
app.include_router(
    job_sync.router
)
app.include_router(
    resume_match.router
)

app.include_router(
    career_advisor.router
)

app.include_router(
    interview_prep.router
)

app.include_router(
    cover_letter.router
)

# Home route
@app.get("/")
def home():
    return {
        "message": "CareerLens Backend Running"
    }
