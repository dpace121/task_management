from sqlalchemy.orm import Session
from app.models.task import Task
from app.schemas.task import TaskCreate, TaskUpdate

#Create task
def create_task(db:Session, task:TaskCreate):
    
    new_task = Task(
        title= task.title,
        description= task.description
    )
    
    db.add(new_task)
    db.commit()
    db.refresh(new_task)
    
    return new_task

#Get all tasks
def get_tasks(db:Session):
    
    return db.query(Task).all()

#Get single task
def get_task(db:Session, task_id:int):
    return db.query(Task).filter(Task.id == task_id).first()

#Update task
def update_task(db:Session, task_id:int, updated_task: TaskUpdate):
    task = db.query(Task).filter(Task.id == task_id).first()
    
    if not task:
        return None
    
    task.title = updated_task.title
    task.description = updated_task.description
    task.status = updated_task.status
    
    db.commit()
    db.refresh(task)
    
    return task

#Delete task
def delete_task(db:Session, task_id: int):
    
    task = db.query(Task).filter(Task.id == task_id).first()
    
    if not task:
        return None
    
    db.delete(task)
    db.commit()
    
    return task