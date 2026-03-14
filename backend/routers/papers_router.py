from fastapi import APIRouter
from services.arxiv_service import search_arxiv

router = APIRouter()

@router.get("/search")
def search(query:str):
    return search_arxiv(query)