from fastapi import APIRouter, Depends
from pydantic import BaseModel
from sqlalchemy.orm import Session

from app.database import get_db

from app.models.chat_history import ChatHistory

router = APIRouter(prefix="/chat", tags=["Chat"])


class ChatRequest(BaseModel):
    question: str
    user_id: str
    course_id: int


@router.post("/")
async def chat(request: ChatRequest, db: Session = Depends(get_db)):
    from app.rag import ask_question

    answer = ask_question(request.question)

    chat = ChatHistory(
        course_id=request.course_id,
        user_id=request.user_id,
        user_question=request.question,
        ai_response=answer,
    )

    db.add(chat)
    db.commit()

    return {"answer": answer}