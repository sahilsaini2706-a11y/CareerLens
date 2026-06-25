from pydantic import BaseModel


class UserCreate(BaseModel):

    name: str
    email: str
    password: str


class UserResponse(BaseModel):

    id: int
    name: str
    email: str

    class Config:
        from_attributes = True

class JobCreate(BaseModel):

    title: str

    company: str

    location: str

    salary: int

    experience: str

    skills: str

from pydantic import BaseModel

class UserCreate(BaseModel):
    name: str
    email: str
    password: str


class UserLogin(BaseModel):
    email: str
    password: str

description: str | None = None