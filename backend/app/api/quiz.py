from fastapi import APIRouter, HTTPException, Depends
from sqlalchemy.orm import Session
import json

from app.database import get_db
from app.models.course import Course
from app.services.quiz_service import generate_quiz

router = APIRouter()


@router.post("/quiz")
def create_quiz(
    course_id: int,
    chapter_index: int,
    db: Session = Depends(get_db),
):
    """
    Generate a quiz for a specific chapter.
    """

    course = db.query(Course).filter(Course.id == course_id).first()

    if not course:
        raise HTTPException(
            status_code=404,
            detail="Course not found."
        )

    course_json = json.loads(course.course_json)

    chapters = course_json.get("chapters", [])

    if chapter_index < 0 or chapter_index >= len(chapters):
        raise HTTPException(
            status_code=400,
            detail="Invalid chapter index."
        )

    chapter = chapters[chapter_index]

    quiz = generate_quiz(chapter)

    return {
        "course_id": course.id,
        "chapter_index": chapter_index,
        "quiz": quiz
    }