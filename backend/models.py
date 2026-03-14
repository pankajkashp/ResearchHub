from sqlalchemy import Column, Integer, String, Text, ForeignKey
from database import Base

class User(Base):
    __tablename__ = "users"

    id = Column(Integer, primary_key=True)
    email = Column(String, unique=True)
    password = Column(String)

class Paper(Base):
    __tablename__ = "papers"

    id = Column(Integer, primary_key=True)
    title = Column(String)
    authors = Column(String)
    abstract = Column(Text)
    workspace = Column(String)

class ChatHistory(Base):
    __tablename__ = "chats"

    id = Column(Integer, primary_key=True)
    workspace = Column(String)
    message = Column(Text)
    response = Column(Text)