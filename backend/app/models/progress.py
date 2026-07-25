from datetime import datetime

from sqlalchemy import (
    Boolean,
    Column,
    DateTime,
    ForeignKey,
    Integer,
)

from app.database import Base


class LearningProgress(Base):
    __tablename__ = "learning_progress"

    id = Column(Integer, primary_key=True, index=True)

    # Course reference
    course_id = Column(Integer, ForeignKey("courses.id"), nullable=False)

    # Current learning position
    chapter_index = Column(Integer, default=0)
    topic_index = Column(Integer, default=0)
    lesson_index = Column(Integer, default=0)

    # Completion status
    completed = Column(Boolean, default=False)

    # Time spent on this lesson (in seconds)
    time_spent = Column(Integer, default=0)

    # Progress percentage (0–100)
    progress_percentage = Column(Integer, default=0)

    # Last accessed timestamp
    last_accessed = Column(DateTime, default=datetime.utcnow)

    # Created timestamp
    created_at = Column(DateTime, default=datetime.utcnow)