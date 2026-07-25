from sqlalchemy import Column, Integer, String, Text, DateTime
from sqlalchemy.sql import func

from app.database import Base


class Course(Base):
    __tablename__ = "courses"

    # Primary Key
    id = Column(Integer, primary_key=True, index=True)

    # Owner of the course (Supabase User ID)
    user_id = Column(String, index=True, nullable=False)

    # Basic Information
    title = Column(String, nullable=False)
    description = Column(Text)
    difficulty = Column(String)
    estimated_time = Column(String)
    prerequisites = Column(Text)

    # Generated Course Content (JSON stored as string)
    course_json = Column(Text)

    # Original uploaded PDF name
    pdf_name = Column(String)

    # Total chapters generated
    total_chapters = Column(Integer, default=0)

    # Progress
    completion_percentage = Column(Integer, default=0)

    # Last accessed
    last_accessed = Column(
        DateTime(timezone=True),
        server_default=func.now()
    )

    # Created time
    created_at = Column(
        DateTime(timezone=True),
        server_default=func.now()
    )