from fastapi import APIRouter
from pydantic import BaseModel
import google.generativeai as genai

router = APIRouter(
    prefix="/cover-letter",
    tags=["Cover Letter"]
)

model = genai.GenerativeModel(
    "gemini-2.5-flash"
)

class CoverLetterRequest(BaseModel):
    name: str
    skills: str
    role: str

@router.post("")
def generate_cover_letter(data: CoverLetterRequest):

    prompt = f"""
    Create a professional cover letter.

    Candidate Name:
    {data.name}

    Skills:
    {data.skills}

    Target Role:
    {data.role}

    Requirements:
    - Professional format
    - Job application ready
    - Mention relevant skills
    - Keep length around 300-400 words
    """

    response = model.generate_content(prompt)

    return {
        "cover_letter": response.text
    }