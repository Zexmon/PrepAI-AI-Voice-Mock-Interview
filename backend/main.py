
from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, Field
from typing import Optional
import json

from database import create_tables, save_session, save_answer


# =====================================
# FASTAPI APPLICATION
# =====================================

app = FastAPI(
    title="PrepAI - Mock Interview API",
    description="Backend for AI Voice Mock Interview Application",
    version="1.0.0"
)


# =====================================
# FRONTEND CONNECTION
# =====================================

app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5173",
        "http://127.0.0.1:5173",
        "https://prep-ai-ai-voice-mock-interview.vercel.app"
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


# =====================================
# DATABASE STARTUP
# =====================================

@app.on_event("startup")
def startup_event():
    create_tables()


# =====================================
# REQUEST MODELS
# =====================================

class InterviewRequest(BaseModel):
    role: str
    topics: list[str]
    difficulty: str
    count: int = Field(ge=1, le=50)


class EvaluationRequest(BaseModel):
    role: str
    difficulty: str
    question: str
    answer: str
    session_id: Optional[int] = None


# =====================================
# INTERVIEW QUESTION BANK
# =====================================

question_bank = {
    "Python": [
        "What are the main features of Python?",
        "Explain the difference between a list and a tuple.",
        "What are Python functions?",
        "What is object-oriented programming in Python?",
        "Explain exception handling in Python."
    ],

    "SQL": [
        "What is the difference between WHERE and HAVING?",
        "Explain SQL joins.",
        "What is database normalization?",
        "What is the difference between RANK and DENSE_RANK?",
        "What are primary and foreign keys?"
    ],

    "DSA": [
        "What is an array?",
        "Explain the difference between a stack and a queue.",
        "What is a linked list?",
        "What is time complexity?",
        "Explain binary search."
    ],

    "React": [
        "What is React?",
        "What are React components?",
        "Explain the useState hook.",
        "What are props in React?",
        "What is the virtual DOM?"
    ],

    "JavaScript": [
        "What is JavaScript?",
        "Explain let, const and var.",
        "What is the difference between == and ===?",
        "What are JavaScript functions?",
        "What is the DOM?"
    ],

    "DBMS": [
        "What is DBMS?",
        "Explain ACID properties.",
        "What is normalization?",
        "What is a primary key?",
        "What is a database transaction?"
    ],

    "HR": [
        "Tell me about yourself.",
        "What are your strengths and weaknesses?",
        "Why should we hire you?",
        "Where do you see yourself in five years?",
        "How do you handle challenges?"
    ],

    "Projects": [
        "Tell me about your major project.",
        "What problem does your project solve?",
        "Which technologies did you use?",
        "What challenges did you face?",
        "What improvements would you make in your project?"
    ]
}


# =====================================
# HOME API
# =====================================

@app.get("/")
def home():
    return {
        "message": "Welcome to PrepAI Backend!",
        "status": "Running"
    }


# =====================================
# HEALTH CHECK API
# =====================================

@app.get("/health")
def health_check():
    return {
        "status": "healthy",
        "application": "PrepAI",
        "database": "SQLite"
    }


# =====================================
# GENERATE INTERVIEW QUESTIONS
# =====================================

@app.post("/api/questions")
def generate_questions(request: InterviewRequest):

    selected_questions = []

    for topic in request.topics:
        selected_questions.extend(
            question_bank.get(topic, [])
        )

    selected_questions = list(
        dict.fromkeys(selected_questions)
    )

    selected_questions = selected_questions[:request.count]

    if not selected_questions:
        raise HTTPException(
            status_code=400,
            detail="No questions found for the selected topics."
        )

    # Save interview session in database
    try:
        session_id = save_session(
            role=request.role,
            difficulty=request.difficulty,
            topics=request.topics,
            total_questions=len(selected_questions)
        )
    except Exception as error:
        raise HTTPException(
            status_code=500,
            detail=f"Could not save interview session: {str(error)}"
        )

    return {
        "session_id": session_id,
        "role": request.role,
        "difficulty": request.difficulty,
        "total_questions": len(selected_questions),
        "questions": selected_questions
    }


# =====================================
# EVALUATE CANDIDATE ANSWER
# =====================================

@app.post("/api/evaluate")
def evaluate_answer(request: EvaluationRequest):

    answer = request.answer.strip()

    if not answer:
        evaluation = {
            "scores": {
                "accuracy": 0,
                "depth": 0,
                "clarity": 0,
                "relevance": 0,
                "communication": 0
            },
            "total_score": 0,
            "feedback": "No answer was recorded.",
            "strengths": [],
            "improvements": [
                "Please provide an answer to this question."
            ],
            "evaluation_method": "Offline rule-based demo"
        }

    else:

        # Analyze answer length
        words = answer.split()
        word_count = len(words)

        # Analyze sentences
        sentences = [
            sentence.strip()
            for sentence in answer.replace("!", ".")
            .replace("?", ".").split(".")
            if sentence.strip()
        ]

        # Remove common words
        stop_words = {
            "what", "is", "are", "the", "a", "an",
            "and", "or", "of", "to", "in", "for",
            "with", "how", "does", "do", "explain",
            "difference", "between"
        }

        question_words = {
            word.strip(".,?!:;()[]{}").lower()
            for word in request.question.split()
        } - stop_words

        answer_words = {
            word.strip(".,?!:;()[]{}").lower()
            for word in words
        }

        matched_words = question_words.intersection(
            answer_words
        )

        # Demo scoring rules
        depth = min(10, max(2, word_count // 8))

        clarity = (
            8 if sentences and all(
                len(sentence.split()) <= 35
                for sentence in sentences
            )
            else 6
        )

        communication = min(
            10,
            max(2, word_count // 7)
        )

        relevance = min(
            10,
            max(3, 5 + len(matched_words))
        )

        # Accuracy is not verified by an AI model
        accuracy = 5

        scores = {
            "accuracy": accuracy,
            "depth": depth,
            "clarity": clarity,
            "relevance": relevance,
            "communication": communication
        }

        total_score = round(
            sum(scores.values()) / len(scores),
            1
        )

        # Generate feedback
        strengths = []
        improvements = []

        if word_count >= 20:
            strengths.append(
                "Provided a detailed response."
            )
        else:
            improvements.append(
                "Try to explain your answer in more detail."
            )

        if len(sentences) >= 2:
            strengths.append(
                "Used multiple sentences to explain the answer."
            )
        else:
            improvements.append(
                "Use complete sentences to explain your points."
            )

        if matched_words:
            strengths.append(
                "Included words related to the interview question."
            )
        else:
            improvements.append(
                "Keep your answer more focused on the question."
            )

        if not improvements:
            improvements.append(
                "Add practical examples to make your answer stronger."
            )

        evaluation = {
            "scores": scores,
            "total_score": total_score,
            "feedback": (
                "This is an offline demo evaluation based on "
                "answer length, sentence structure and keyword "
                "matching. Accuracy has not been verified by "
                "an AI model or answer key."
            ),
            "strengths": strengths,
            "improvements": improvements,
            "evaluation_method": "Offline rule-based demo"
        }

    # Save answer and evaluation in SQLite
    if request.session_id is not None:
        try:
            save_answer(
                session_id=request.session_id,
                question=request.question,
                answer=answer,
                evaluation=json.dumps(evaluation)
            )
        except Exception as error:
            raise HTTPException(
                status_code=500,
                detail=f"Could not save answer: {str(error)}"
            )

    return evaluation


# =====================================
# APPLICATION INFORMATION
# =====================================

@app.get("/api/database-status")
def database_status():
    return {
        "database": "SQLite",
        "status": "Connected",
        "message": "PrepAI database is configured."
    }
