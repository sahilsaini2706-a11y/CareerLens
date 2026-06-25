from fastapi import APIRouter
from fastapi import UploadFile
from fastapi import File

import pdfplumber

from app.database import SessionLocal
from app.models import Job

from fastapi.responses import FileResponse

from reportlab.platypus import (
    SimpleDocTemplate,
    Paragraph,
    Spacer
)

from reportlab.lib.styles import (
    getSampleStyleSheet
)

router = APIRouter(
    prefix="/resume",
    tags=["Resume"]
)

SKILLS = [
    "Python",
    "Java",
    "C++",
    "SQL",
    "Machine Learning",
    "Deep Learning",
    "AWS",
    "Power BI",
    "Excel",
    "React",
    "FastAPI",
    "JavaScript"
]


@router.post("/upload")
async def upload_resume(
    file: UploadFile = File(...)
):

    text = ""

    with open(
        "temp_resume.pdf",
        "wb"
    ) as buffer:

        buffer.write(
            await file.read()
        )

    with pdfplumber.open(
        "temp_resume.pdf"
    ) as pdf:

        for page in pdf.pages:

            extracted = page.extract_text()

            if extracted:

                text += extracted

    found_skills = []

    for skill in SKILLS:

        if skill.lower() in text.lower():

            found_skills.append(skill)

    # Resume Score Calculation

    skill_score = min(
        len(found_skills) * 5,
        40
    )

    project_score = 0

    if "project" in text.lower():

        project_score = 20

    experience_score = 0

    if (
        "internship" in text.lower()
        or
        "experience" in text.lower()
    ):

        experience_score = 20

    education_score = 20

    resume_score = (
        skill_score +
        project_score +
        experience_score +
        education_score
    )

    db = SessionLocal()

    jobs = db.query(Job).all()

    matches = []

    for job in jobs:

        if not job.skills:

            continue

        job_skills = [
            skill.strip()
            for skill in job.skills.split(",")
        ]

        matched = len(
            set(found_skills)
            &
            set(job_skills)
        )

        score = 0

        if len(job_skills) > 0:

            score = round(
                (matched / len(job_skills)) * 100
            )

        missing_skills = list(
            set(job_skills)
            -
            set(found_skills)
        )

        matches.append({

            "title": job.title,

            "company": job.company,

            "location": job.location,

            "salary": job.salary,

            "experience": job.experience,

            "score": score,

            "missing_skills": missing_skills

        })

    matches.sort(
        key=lambda x: x["score"],
        reverse=True
    )

    db.close()

    suggestions = []

    for match in matches[:5]:

        for skill in match["missing_skills"]:

            if skill not in suggestions:

                suggestions.append(skill)

    return {

    "resume_score": resume_score,

    "skill_score": skill_score,

    "project_score": project_score,

    "experience_score": experience_score,

    "education_score": education_score,

    "skills": found_skills,

    "matches": matches[:5],

    "suggestions": suggestions[:10]

}

@router.post("/report")
async def generate_report(
    file: UploadFile = File(...)
):

    text = ""

    with open(
        "temp_resume.pdf",
        "wb"
    ) as buffer:

        buffer.write(
            await file.read()
        )

    with pdfplumber.open(
        "temp_resume.pdf"
    ) as pdf:

        for page in pdf.pages:

            extracted = page.extract_text()

            if extracted:

                text += extracted

    found_skills = []

    for skill in SKILLS:

        if skill.lower() in text.lower():

            found_skills.append(skill)

    db = SessionLocal()

    jobs = db.query(Job).all()

    matches = []

    for job in jobs:

        if not job.skills:

            continue

        job_skills = [
            skill.strip()
            for skill in job.skills.split(",")
        ]

        matched = len(
            set(found_skills) &
            set(job_skills)
        )

        score = 0

        if len(job_skills) > 0:

            score = round(
                (matched / len(job_skills)) * 100
            )

        missing_skills = list(
            set(job_skills) -
            set(found_skills)
        )

        matches.append({

            "title": job.title,

            "company": job.company,

            "score": score,

            "missing_skills": missing_skills

        })

    matches.sort(
        key=lambda x: x["score"],
        reverse=True
    )

    skill_score = min(
        len(found_skills) * 4,
        40
    )

    project_score = (
        20
        if "project" in text.lower()
        else 10
    )

    experience_score = (
        20
        if "experience" in text.lower()
        else 10
    )

    education_score = (
        20
        if (
            "b.tech" in text.lower()
            or "bachelor" in text.lower()
            or "degree" in text.lower()
        )
        else 10
    )

    resume_score = (
        skill_score +
        project_score +
        experience_score +
        education_score
    )

    pdf_file = "resume_report.pdf"

    doc = SimpleDocTemplate(
        pdf_file
    )

    styles = getSampleStyleSheet()

    content = []

    content.append(
        Paragraph(
            "CareerLens Resume Analysis Report",
            styles["Title"]
        )
    )

    content.append(
        Spacer(1, 20)
    )

    content.append(
        Paragraph(
            f"Resume Score: {resume_score}/100",
            styles["Heading2"]
        )
    )

    content.append(
        Spacer(1, 10)
    )

    content.append(
        Paragraph(
            f"Skills Found: {', '.join(found_skills)}",
            styles["Normal"]
        )
    )

    content.append(
        Spacer(1, 15)
    )

    content.append(
        Paragraph(
            "Top Job Matches",
            styles["Heading2"]
        )
    )

    for match in matches[:5]:

        content.append(
            Paragraph(
                f"{match['title']} - "
                f"{match['company']} "
                f"({match['score']}%)",
                styles["Normal"]
            )
        )

    content.append(
        Spacer(1, 15)
    )

    if matches:

        content.append(
            Paragraph(
                "Missing Skills",
                styles["Heading2"]
            )
        )

        content.append(
            Paragraph(
                ", ".join(
                    matches[0][
                        "missing_skills"
                    ]
                ),
                styles["Normal"]
            )
        )

    content.append(
        Spacer(1, 15)
    )

    content.append(
        Paragraph(
            "Recommendations",
            styles["Heading2"]
        )
    )

    content.append(
        Paragraph(
            "Add more projects, certifications and in-demand skills.",
            styles["Normal"]
        )
    )

    doc.build(content)

    db.close()

    return FileResponse(
        pdf_file,
        media_type="application/pdf",
        filename="CareerLens_Report.pdf"
    )

@router.post("/skill-gap")
async def skill_gap(
    file: UploadFile = File(...)
):

    text = ""

    with open(
        "temp_resume.pdf",
        "wb"
    ) as buffer:

        buffer.write(
            await file.read()
        )

    with pdfplumber.open(
        "temp_resume.pdf"
    ) as pdf:

        for page in pdf.pages:

            extracted = page.extract_text()

            if extracted:

                text += extracted

    found_skills = []

    for skill in SKILLS:

        if skill.lower() in text.lower():

            found_skills.append(skill)

    db = SessionLocal()

    jobs = db.query(Job).all()

    skill_gap = {}

    for job in jobs:

        if not job.skills:

            continue

        job_skills = [
            s.strip()
            for s in job.skills.split(",")
        ]

        for skill in job_skills:

            if skill not in found_skills:

                skill_gap[skill] = (
                    skill_gap.get(skill, 0) + 1
                )

    db.close()

    sorted_skills = sorted(
        skill_gap.items(),
        key=lambda x: x[1],
        reverse=True
    )

    return {
        "skill_gap": sorted_skills[:10]
    }