from fastapi import APIRouter
from pydantic import BaseModel
import google.generativeai as genai
import os
from dotenv import load_dotenv

load_dotenv()

genai.configure(
    api_key=os.getenv("GEMINI_API_KEY")
)


model = genai.GenerativeModel(
    "gemini-2.5-flash"
)

router = APIRouter(
    prefix="/career-advisor",
    tags=["Career Advisor"]
)


class CareerRequest(BaseModel):
    current_skills: str
    target_role: str


@router.post("")
def career_advisor(data: CareerRequest):

    prompt = f"""
    You are an expert career mentor.

    Current Skills:
    {data.current_skills}

    Target Role:
    {data.target_role}

    Create a detailed learning roadmap.

    Return only numbered steps.
    """

    response = model.generate_content(
        prompt
    )

    return {
        "roadmap": response.text
    }