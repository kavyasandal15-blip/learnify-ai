from fastapi import APIRouter, Depends, Query
from sqlalchemy.orm import Session

from app.database import get_db
from app.models.course import Course

router = APIRouter(tags=["Library"])


@router.get("/library")
def library(
    user_id: str = Query(...),
    db: Session = Depends(get_db)
):
    courses = (
        db.query(Course)
        .filter(Course.user_id == user_id)
        .order_by(Course.id.desc())
        .all()
    )

    return [
        {
            "id": course.id,
            "title": course.title,
            "description": course.description,
            "difficulty": course.difficulty,
            "completion_percentage": course.completion_percentage,
            "total_chapters": course.total_chapters,
        }
        for course in courses
    ]