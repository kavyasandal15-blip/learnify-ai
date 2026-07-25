from sqlalchemy import (
    Column,
    Integer,
    ForeignKey,
    DateTime,
)
from sqlalchemy.sql import func

from app.database import Base


class QuizAttempt(Base):
    __tablename__ = "quiz_attempts"

    id = Column(Integer, primary_key=True, index=True)

    # Linked course
    course_id = Column(
        Integer,
        ForeignKey("courses.id"),
        nullable=False,
    )

    # Which chapter quiz
    chapter_index = Column(Integer, nullable=False)

    # Quiz statistics
    score = Column(Integer, nullable=False)

    total_questions = Column(Integer, nullable=False)

    percentage = Column(Integer, nullable=False)

    # Time taken in seconds
    time_taken = Column(Integer, default=0)

    # Number of attempts for this quiz
    attempt_number = Column(Integer, default=1)

    # Timestamp
    created_at = Column(
        DateTime(timezone=True),
        server_default=func.now(),
    )