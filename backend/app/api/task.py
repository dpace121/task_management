from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from app.db.database import get_db
from app.schemas.task import (TaskCreate, TaskUpdate, TaskResponse)
from app.services import create_task, get_task, get_tasks, update_task, delete_task



router = APIRouter( prefix="/tasks", tags=["Tasks"])

#Create Task
@router.post("/", response_model=TaskResponse)
def create_new_task(
    task: TaskCreate, db:Session=Depends(get_db) 
):
    return create_task(db, task)

#Get alll Tasks
@router.get("/", response_model = list[TaskResponse])
def get_all_tasks(db:Session = Depends(get_db)):
    return get_tasks(db)

#Get single task
@router.get("/{task_id}", response_model=TaskResponse)
def get_single_task(
    task_id:int, db:Session= Depends(get_db)):
    
    task = get_task(db, task_id)
    
    if not task:
        raise HTTPException(
            status_code=404, detail="Task not found"
        )
    return task

#Update task
@router.put("/{task_id}", response_model = TaskResponse)
def update_task_route(task_id:int, updated_task: TaskUpdate, db:Session = Depends(get_db)):
    task = update_task(db, task_id, updated_task)
    
    if not task:
        raise HTTPException(
            status_code=404, detail="Task not found"
        )
        
    return task

#Delete Task
@router.delete("/{task_id}")
def delete_task_route(task_id: int, db:Session = Depends(get_db)):
    task = delete_task(db, task_id)
    
    if not task:
        raise HTTPException(
            status_code=404,
            detail="Task not found"
        )
        
    return {
        "message":"Task deleted successfully"
    }