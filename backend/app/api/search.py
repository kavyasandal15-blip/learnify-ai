from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from app.database import get_db
from app.models.course import Course
import json

router = APIRouter(tags=["Search"])


@router.get("/search")
def search_courses(user_id: str, query: str, db: Session = Depends(get_db)):
    query = query.lower()
    results = []

    courses = (
        db.query(Course)
        .filter(Course.user_id == user_id)
        .all()
    )

    for course in courses:
        course_data = json.loads(course.course_json)

        # Search course title
        if query in course.title.lower():
            results.append({
                "type": "Course",
                "title": course.title,
                "course_id": course.id
            })

        for chapter in course_data.get("chapters", []):

            if query in chapter.get("chapter_title", "").lower():
                results.append({
                    "type": "Chapter",
                    "title": chapter["chapter_title"],
                    "course_id": course.id
                })

            for topic in chapter.get("topics", []):

                if query in topic.get("topic_title", "").lower():
                    results.append({
                        "type": "Topic",
                        "title": topic["topic_title"],
                        "course_id": course.id
                    })

                for lesson in topic.get("lessons", []):

                    if (
                        query in lesson.get("lesson_title", "").lower()
                        or query in lesson.get("explanation", "").lower()
                    ):
                        results.append({
                            "type": "Lesson",
                            "title": lesson["lesson_title"],
                            "course_id": course.id
                        })

    return results