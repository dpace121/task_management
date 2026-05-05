from pydantic import BaseModel
from datetime import datetime
from typing import Optional



# Create Task Schema
class TaskCreate(BaseModel):
    title: str
    description: str
    status: str = "pending"
    due_date: Optional[str] = None

    
# Update Task Schema
class TaskUpdate(BaseModel):
    title: str
    description: str
    status: str
    
#Response Schema
class TaskResponse(BaseModel):
    id: int
    title: str
    description: str
    status: str
    
    class Config:
        from_attributes = True  #Allows Pydantic to convert ORM objects into JSON responses
    