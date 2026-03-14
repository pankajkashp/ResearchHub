from fastapi import APIRouter
from sqlalchemy.orm import Session
from database import SessionLocal
import models
from services.groq_client import ask_llm

router = APIRouter()

@router.post("/chat")
def chat(workspace:str, question:str):

    db = SessionLocal()

    papers = db.query(models.Paper).filter(models.Paper.workspace == workspace).all()

    context = ""

    for p in papers:
        context += p.abstract + "\n"

    answer = ask_llm(context, question)

    return {"answer":answer}