from fastapi import APIRouter
from pydantic import BaseModel
import google.generativeai as genai

router = APIRouter(
    prefix="/interview-prep",
    tags=["Interview Prep"]
)

class InterviewRequest(BaseModel):
    role: str
    experience: str

model = genai.GenerativeModel("gemini-2.5-flash")

@router.post("")
def interview_prep(data: InterviewRequest):

    prompt = f"""
    You are an interview coach.

    Role: {data.role}
    Experience: {data.experience}

    Generate:

    1. 10 Technical Interview Questions
    2. 5 HR Questions
    3. Sample Answers
    4. Preparation Tips

    Format neatly.
    """

    response = model.generate_content(prompt)

    return {
        "result": response.text
    }