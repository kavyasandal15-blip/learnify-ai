from fastapi import APIRouter, Depends, Query
from sqlalchemy.orm import Session
from sqlalchemy import func

from app.database import get_db
from app.models.course import Course
from app.models.quiz_attempt import QuizAttempt
from app.models.progress import LearningProgress

router = APIRouter(tags=["Dashboard"])


@router.get("/dashboard")
def dashboard(
    user_id: str = Query(...),
    db: Session = Depends(get_db)
):
    total_courses = (
        db.query(Course)
        .filter(Course.user_id == user_id)
        .count()
    )

    average_quiz = (
        db.query(func.avg(QuizAttempt.percentage))
        .scalar()
        or 0
    )

    learning_time = (
        db.query(func.sum(LearningProgress.time_spent))
        .scalar()
        or 0
    )

    return {
        "courses": total_courses,
        "average_quiz": round(average_quiz),
        "learning_time": learning_time,
    }