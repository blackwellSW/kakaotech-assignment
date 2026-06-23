import os
from fastapi import FastAPI, Depends, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from sqlalchemy import create_engine, Column, Integer, String, Boolean
from sqlalchemy.ext.declarative import declarative_base
from sqlalchemy.orm import sessionmaker, Session
from pydantic import BaseModel
from typing import Optional

# DB 설정
DATABASE_URL = os.environ.get("DATABASE_URL", "sqlite:///./todos.db")
engine = create_engine(DATABASE_URL, connect_args={"check_same_thread": False})
SessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=engine)
Base = declarative_base()

# DB 모델
class Todo(Base):
    __tablename__ = "todos"
    id = Column(Integer, primary_key=True, index=True)
    text = Column(String)
    is_completed = Column(Boolean, default=False)
    date = Column(String)

# Pydantic 스키마
class TodoCreate(BaseModel):
    text: str
    date: str

class TodoUpdate(BaseModel):
    text: Optional[str] = None
    is_completed: Optional[bool] = None
    date: Optional[str] = None

class TodoResponse(BaseModel):
    id: int
    text: str
    is_completed: bool
    date: str

    model_config = {"from_attributes": True}

# 테이블 생성
Base.metadata.create_all(bind=engine)

# FastAPI 앱 생성
app = FastAPI(title="Todo API")

# CORS 설정
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# DB 세션 의존성
def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()

# 엔드포인트
@app.get("/todos", response_model=list[TodoResponse])
def get_todos(
    date: Optional[str] = None,
    filter: Optional[str] = None,
    search: Optional[str] = None,
    db: Session = Depends(get_db),
):
    query = db.query(Todo)
    if date:
        query = query.filter(Todo.date == date)
    if filter == "active":
        query = query.filter(Todo.is_completed == False)
    elif filter == "completed":
        query = query.filter(Todo.is_completed == True)
    if search:
        query = query.filter(Todo.text.contains(search))
    return query.all()

@app.get("/todos/counts")
def get_todo_counts(start: str, end: str, db: Session = Depends(get_db)):
    todos = db.query(Todo).filter(Todo.date >= start, Todo.date <= end).all()
    counts: dict[str, int] = {}
    for todo in todos:
        counts[todo.date] = counts.get(todo.date, 0) + 1
    return counts

@app.post("/todos", response_model=TodoResponse)
def create_todo(todo: TodoCreate, db: Session = Depends(get_db)):
    db_todo = Todo(**todo.model_dump())
    db.add(db_todo)
    db.commit()
    db.refresh(db_todo)
    return db_todo

@app.put("/todos/{id}", response_model=TodoResponse)
def update_todo(id: int, todo: TodoUpdate, db: Session = Depends(get_db)):
    db_todo = db.query(Todo).filter(Todo.id == id).first()
    if not db_todo:
        raise HTTPException(status_code=404, detail="Todo not found")
    for key, value in todo.model_dump(exclude_unset=True).items():
        setattr(db_todo, key, value)
    db.commit()
    db.refresh(db_todo)
    return db_todo

@app.delete("/todos/{id}")
def delete_todo(id: int, db: Session = Depends(get_db)):
    db_todo = db.query(Todo).filter(Todo.id == id).first()
    if not db_todo:
        raise HTTPException(status_code=404, detail="Todo not found")
    db.delete(db_todo)
    db.commit()
    return {"ok": True}