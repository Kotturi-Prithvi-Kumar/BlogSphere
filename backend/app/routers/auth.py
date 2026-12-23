from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session
from sqlalchemy.exc import IntegrityError
from app.database import get_db
from app.models.user import User
from app.schemas.user import UserCreate, UserResponse
from app.utils.security import hash_password
from app.schemas.user import UserLogin
from app.utils.security import verify_password, create_access_token
from app.utils.dependencies import get_current_user
    
router = APIRouter(prefix="/auth", tags=["Authentication"])

@router.post("/register", response_model=UserResponse, status_code=status.HTTP_201_CREATED)

def register_user(user_data: UserCreate, db: Session = Depends(get_db)):
    existing_user = db.query(User).filter((User.username == user_data.username)|(User.email == user_data.email)).first()

    if existing_user: 
        raise HTTPException(status_code=status.HTTP_409_CONFLICT, detail="Username or email already registered")

    hashed_password = hash_password(user_data.password)

    new_user = User(username=user_data.username, email=user_data.email, hashed_password = hashed_password)

    try:
        db.add(new_user)
        db.commit()
        db.refresh(new_user)

    except IntegrityError:
        db.rollback()
        raise HTTPException(
            status_code=status.HTTP_409_CONFLICT,
            detail="Username or email already registered"
        )

    except Exception:
        db.rollback()
        raise


    return new_user    

@router.post('/login')
def login_user(user_data: UserLogin,db: Session = Depends(get_db)):
    user = db.query(User).filter(User.email == user_data.email).first()

    if not user or not verify_password(user_data.password,user.hashed_password):
        raise HTTPException(status_code=status.HTTP_401_UNAUTHORIZED,detail="Invalid email or password")

    access_token = create_access_token(data={'sub':str(user.id)})

    return {"access_token": access_token, "token_type": "bearer" }

@router.get("/me", response_model=UserResponse)
def get_my_profile(
    current_user: User = Depends(get_current_user)
):
    return current_user