from sqlalchemy import (
    Column,
    Integer,
    String,
    ForeignKey,
    DateTime,
)
from sqlalchemy.sql import func

from app.database import Base


class LearningActivity(Base):
    __tablename__ = "learning_activity"

    id = Column(Integer, primary_key=True, index=True)

    # Linked Course
    course_id = Column(
        Integer,
        ForeignKey("courses.id"),
        nullable=False,
    )

    # Activity Type
    # upload, course_generated, lesson_completed,
    # quiz_completed, ai_chat, course_completed
    activity_type = Column(String, nullable=False)

    # Description shown in timeline
    description = Column(String, nullable=False)

    # Optional chapter reference
    chapter_index = Column(Integer, nullable=True)

    # Timestamp
    created_at = Column(
        DateTime(timezone=True),
        server_default=func.now(),
    )