from fastapi import APIRouter, Depends
from pydantic import BaseModel
from sqlalchemy.orm import Session

from app.database import get_db
from app.models.progress import LearningProgress

router = APIRouter()


class ProgressRequest(BaseModel):
    course_id: int
    chapter_index: int
    topic_index: int
    lesson_index: int


@router.post("/progress")
def mark_lesson_complete(
    request: ProgressRequest,
    db: Session = Depends(get_db)
):
    existing = (
        db.query(LearningProgress)
        .filter(
            LearningProgress.course_id == request.course_id,
            LearningProgress.chapter_index == request.chapter_index,
            LearningProgress.topic_index == request.topic_index,
            LearningProgress.lesson_index == request.lesson_index,
        )
        .first()
    )

    if existing:
        existing.completed = True
    else:
        progress = LearningProgress(
            course_id=request.course_id,
            chapter_index=request.chapter_index,
            topic_index=request.topic_index,
            lesson_index=request.lesson_index,
            completed=True,
        )
        db.add(progress)

    db.commit()

    return {
        "message": "Lesson marked as complete!"
    }
    
@router.get("/progress/{course_id}")
def get_progress(course_id: int, db: Session = Depends(get_db)):
    progress = (
        db.query(LearningProgress)
        .filter(LearningProgress.course_id == course_id)
        .all()
    )

    completed_lessons = [
        {
            "chapter_index": p.chapter_index,
            "topic_index": p.topic_index,
            "lesson_index": p.lesson_index,
            "completed": p.completed,
        }
        for p in progress
    ]

    return {
        "course_id": course_id,
        "completed_lessons": completed_lessons,
        "completed_count": len(completed_lessons),
    }