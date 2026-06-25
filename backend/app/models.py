from sqlalchemy import Column
from sqlalchemy import Integer
from sqlalchemy import String

from app.database import Base


class User(Base):

    __tablename__ = "users"

    id = Column(
        Integer,
        primary_key=True,
        index=True
    )

    name = Column(
        String,
        nullable=False
    )

    email = Column(
        String,
        unique=True,
        nullable=False
    )

    password = Column(
        String,
        nullable=False
    )

class Job(Base):

    __tablename__ = "jobs"

    id = Column(
        Integer,
        primary_key=True,
        index=True
    )

    title = Column(String)

    company = Column(String)

    location = Column(String)

    salary = Column(Integer)

    experience = Column(String)

    skills = Column(String)
    
    description = Column(String)

    url = Column(String)

class SavedJob(Base):

    __tablename__ = "saved_jobs"

    id = Column(
        Integer,
        primary_key=True,
        index=True
    )

    job_id = Column(
        Integer
    )

class AppliedJob(Base):

    __tablename__ = "applied_jobs"

    id = Column(
        Integer,
        primary_key=True,
        index=True
    )

    job_id = Column(Integer)

    status = Column(
        String,
        default="Applied"
    )

class Application(Base):

    __tablename__ = "applications"

    id = Column(
        Integer,
        primary_key=True,
        index=True
    )

    job_title = Column(String)

    company = Column(String)

    status = Column(String)

