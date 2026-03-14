from pydantic import BaseModel

class UserCreate(BaseModel):
    email: str
    password: str

class Login(BaseModel):
    email: str
    password: str

class ChatRequest(BaseModel):
    workspace: str
    question: str