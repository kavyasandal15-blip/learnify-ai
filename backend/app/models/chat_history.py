from sqlalchemy import (
    Column,
    Integer,
    Text,
    ForeignKey,
    DateTime,
)
from sqlalchemy.sql import func

from app.database import Base


class ChatHistory(Base):
    __tablename__ = "chat_history"

    id = Column(Integer, primary_key=True, index=True)

    # Linked Course
    course_id = Column(
        Integer,
        ForeignKey("courses.id"),
        nullable=False,
    )
    user_id = Column(
    Text,
    nullable=False,
)

    # User Question
    user_question = Column(Text, nullable=False)

    # AI Response
    ai_response = Column(Text, nullable=False)

    # Timestamp
    created_at = Column(
        DateTime(timezone=True),
        server_default=func.now(),
    )