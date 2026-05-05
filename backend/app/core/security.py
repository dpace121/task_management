from passlib.context import CryptContext
from jose import jwt
from datetime import datetime, timedelta, timezone
from app.core.config import SECRET_KEY, ALGORITHM, ACCESS_TOKEN_EXPIRE_MINUTES
from app.db.database import SessionLocal
from app.models.user import User



pwd_context = CryptContext(
    schemes=["bcrypt"],
    deprecated="auto"
)


# PASSWORD UTILITIES

def hash_password(password: str) -> str:
    return pwd_context.hash(password)


def verify_password(plain: str, hashed: str) -> bool:
    try:
        return pwd_context.verify(plain, hashed)
    except Exception:
        return False


# SIMPLE PASSWORD VALIDATION

def is_password_valid(password: str) -> tuple[bool, str]:
    if not password:
        return False, "Password is required."

    if len(password) < 8:
        return False, "Password must be at least 8 characters."

    return True, ""

# -------------------------
# JWT TOKEN UTILITY
# -------------------------

def create_access_token(data: dict) -> str:
    to_encode = data.copy()  # copy to avoid mutating original

    expire = datetime.now(timezone.utc) + timedelta(minutes=ACCESS_TOKEN_EXPIRE_MINUTES)
    to_encode.update({"exp": expire}) # add expiry time to payload

    return jwt.encode(to_encode, SECRET_KEY, algorithm=ALGORITHM)


# -------------------------
# REGISTER USER
# -------------------------

def register_user(name: str, email: str, password: str) -> dict:
    email = email.lower().strip() #removes whitespace
    db = SessionLocal()
    
    try:
        if not name.strip():
            return {"error": "Name cannot be empty."}

        existing_user = db.query(User).filter(User.email == email).first()
        if existing_user:
            return {"error": "Email already registered."}

        valid, reason = is_password_valid(password)
        if not valid:
            return {"error": reason}

        new_user = User(
            username=name.strip(), # maps to User.username column
            email= email,
            password = hash_password(password)
        )
        
        db.add(new_user)
        db.commit()
        db.refresh(new_user)

        return {
            "message": "Registration successful.",
            "user": {
            "id": new_user.id,
            "name": new_user.username,
            "email": new_user.email
        }
    }

    finally:
        db.close()


# -------------------------
# LOGIN USER
# -------------------------

def login_user(email: str, password: str) -> dict:
    email = email.lower().strip() # normalize email
    db = SessionLocal()  # open DB session

    try:
        user = db.query(User).filter(User.email == email).first()
        dummy_hash = "$2b$12$KIXobDjHaGbFS3e1YT6yAeDDtKZMb0QTKQ3LYG2JfQW7eFjRFyAS6"

        hashed = user.password if user else dummy_hash
        is_valid = verify_password(password, hashed)

        if not user or not is_valid:
            return {"error": "Invalid email or password."}

        return {
        "message": "Login successful.",
        "user": {
            "id": user.id,
            "name": user.username,
            "email": user.email
        }
    }
    
    finally:
        db.close()