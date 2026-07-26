
from fastapi import APIRouter, UploadFile, File, Depends, Form
from sqlalchemy.orm import Session

import json
import os
import shutil

from app.database import get_db
from app.models.course import Course
from app.services.pdf_service import extract_text
from app.services.llm_service import generate_course

router = APIRouter()

UPLOAD_FOLDER = "uploads"
os.makedirs(UPLOAD_FOLDER, exist_ok=True)


@router.post("/upload")
async def upload_pdf(
    file: UploadFile = File(...),
    user_id: str = Form(...),
    db: Session = Depends(get_db)
):
    try:
        # Save uploaded PDF
        file_path = os.path.join(UPLOAD_FOLDER, file.filename)

        with open(file_path, "wb") as buffer:
            shutil.copyfileobj(file.file, buffer)

        # Extract text
        extracted_text = extract_text(file_path)

        print("=" * 50)
        print("Extracted text length:", len(extracted_text))
        print("First 300 chars:")
        print(repr(extracted_text[:300]))
        print("=" * 50)

        # Save PDF chunks into ChromaDB
        add_document(extracted_text, file.filename)
        add_document(extracted_text, file.filename)

        # Generate AI course
        course = generate_course(extracted_text)

        print("AI Response:", course)

        # Save course to database
        new_course = Course(
            user_id=user_id,
            title=course.get("course_title", "Untitled Course"),
            description=course.get("course_description", ""),
            difficulty=course.get("difficulty", ""),
            estimated_time=course.get(
                "estimated_learning_time",
                course.get("estimated_time", "")
            ),
            prerequisites="\n".join(course.get("prerequisites", [])),
            course_json=json.dumps(course),
            pdf_name=file.filename,
            total_chapters=len(course.get("chapters", []))
        )

        db.add(new_course)
        db.commit()
        db.refresh(new_course)

        return {
            "message": "Course Generated Successfully",
            "course_id": new_course.id,
            "filename": file.filename,
            "course": course
        }

    except Exception as e:
        print("UPLOAD ERROR:", str(e))
        raise