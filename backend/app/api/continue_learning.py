from fastapi import APIRouter, Depends, Query
from sqlalchemy.orm import Session

from app.database import get_db
from app.models.course import Course

router = APIRouter(tags=["Continue Learning"])


@router.get("/continue-learning")
def continue_learning(
    user_id: str = Query(...),
    db: Session = Depends(get_db)
):
    latest_course = (
        db.query(Course)
        .filter(Course.user_id == user_id)
        .order_by(Course.created_at.desc())
        .first()
    )

    if not latest_course:
        return None

    return {
        "id": latest_course.id,
        "title": latest_course.title,
        "description": latest_course.description,
        "completion_percentage": latest_course.completion_percentage,
        "total_chapters": latest_course.total_chapters,
    }