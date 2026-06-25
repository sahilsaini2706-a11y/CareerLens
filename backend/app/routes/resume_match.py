from fastapi import APIRouter
from pydantic import BaseModel

router = APIRouter(
    prefix="/resume-match",
    tags=["Resume Match"]
)

class MatchRequest(BaseModel):
    resume_skills: list
    job_skills: list


@router.post("")
def match_resume(data: MatchRequest):

    resume_set = set(
        skill.lower()
        for skill in data.resume_skills
    )

    job_set = set(
        skill.lower()
        for skill in data.job_skills
    )

    matched = list(
        resume_set.intersection(job_set)
    )

    missing = list(
        job_set - resume_set
    )

    score = 0

    if len(job_set) > 0:

        score = round(
            (
                len(matched)
                / len(job_set)
            ) * 100,
            2
        )

    return {
        "score": score,
        "matched": matched,
        "missing": missing
    }