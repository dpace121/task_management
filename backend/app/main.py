from fastapi import FastAPI
from app.api import auth, task
from fastapi.middleware.cors import CORSMiddleware
from app.db.database import engine, Base
from app.models import User, Task

#Create tables
Base.metadata.create_all(bind=engine)

app = FastAPI()

# ── CORS 
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],   # React dev server
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

#Include routers
app.include_router(auth.router)
app.include_router(task.router)

@app.get("/")
def root():
    return {"message":"Task Management API Running"}