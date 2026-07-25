from app.api.search import router as search_router
from app.api.library import router as library_router
from app.api.course import router as course_router
from app.api.continue_learning import router as continue_learning_router
from app.api.dashboard import router as dashboard_router
from app.api.courses import router as courses_router
from app.models.quiz_attempt import QuizAttempt
from app.models.chat_history import ChatHistory
from app.models.learning_activity import LearningActivity
from app.api.chat import router as chat_router
from app.api.progress import router as progress_router
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.api.upload import router as upload_router
from app.api.quiz import router as quiz_router

from app.database import Base, engine
from app.models.course import Course
from app.models.progress import LearningProgress

app = FastAPI(title="Learnify AI API")

Base.metadata.create_all(bind=engine)

app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:3000",
        "http://127.0.0.1:3000",
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

print(upload_router)
print(progress_router)
print(chat_router)

app.include_router(upload_router)
app.include_router(progress_router)
app.include_router(chat_router)
app.include_router(quiz_router)
app.include_router(courses_router)
app.include_router(dashboard_router)
app.include_router(continue_learning_router)
app.include_router(course_router)
app.include_router(library_router)
app.include_router(search_router)

@app.get("/")
def root():
    return {
        "message": "Learnify AI Backend Running 🚀"
    }