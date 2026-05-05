from fastapi import APIRouter, HTTPException
from pydantic import BaseModel, EmailStr
from app.core.security import register_user, login_user, create_access_token
from app.schemas.auth import RegisterRequest, LoginRequest

router = APIRouter(
    prefix="/auth",
    tags=["Auth"]
)


#Routes
@router.post("/register")
def register(data: RegisterRequest):
    result = register_user(data.name, data.email, data.password)

    if "error" in result:
        raise HTTPException(status_code=400, detail=result["error"])

    return result


@router.post("/login")
def login(data: LoginRequest):
    result = login_user(data.email, data.password)

    if "error" in result:
        raise HTTPException(status_code=401, detail=result["error"])

    # ✅ Generate token and include in response
    access_token = create_access_token(data={"sub": result["user"]["email"]})

    return {
        "message": result["message"],
        "user": result["user"],
        "access_token": access_token  
    }