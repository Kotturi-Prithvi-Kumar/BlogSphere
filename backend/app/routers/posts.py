from fastapi import APIRouter, Depends, HTTPException, status, Query
from sqlalchemy.orm import Session
from sqlalchemy import select

from app.database import get_db
from app.models.post import Post
from app.schemas.post import PostCreate, PostResponse, PostUpdate
from app.utils.dependencies import get_current_user

router = APIRouter(prefix="/posts", tags=['Posts'])

@router.post("/", response_model=PostResponse, status_code=status.HTTP_201_CREATED)
def create_post(
    post_data: PostCreate,
    db: Session = Depends(get_db),
    current_user = Depends(get_current_user)
):
    new_post = Post(
        title=post_data.title,
        content=post_data.content,
        published=post_data.published,
        author_id=current_user.id
    )

    db.add(new_post)
    db.commit()
    db.refresh(new_post)

    return new_post



@router.get("/", response_model=list[PostResponse])
def get_all_posts(
    skip: int = Query(default=0, ge=0),
    limit: int = Query(default=10, ge=1, le=100),
    search: str | None = None,
    db: Session = Depends(get_db),
    current_user=Depends(get_current_user)
):
    query = select(Post).where(
        Post.author_id == current_user.id
    )

    if search:
        search_pattern = f"%{search}%"

        query = query.where(
            Post.title.ilike(search_pattern) |
            Post.content.ilike(search_pattern)
        )

    posts = db.scalars(
        query.offset(skip).limit(limit)
    ).all()

    return posts

@router.get("/public", response_model=list[PostResponse])
def get_public_posts(db: Session = Depends(get_db)):
    posts = db.scalars(
    select(Post).where(Post.published.is_(True))).all()

    return posts 

@router.get("/public/{post_id}", response_model=PostResponse)
def get_public_post(
    post_id: int,
    db: Session = Depends(get_db)
):
    post = db.scalar(
        select(Post).where(
            Post.id == post_id,
            Post.published.is_(True)
        )
    )

    if not post:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Post not found"
        )

    return post

@router.get("/{post_id}", response_model=PostResponse)
def get_post(
    post_id: int,
    db: Session = Depends(get_db),
    current_user=Depends(get_current_user)
):
    post = db.scalar(
        select(Post).where(
            Post.id == post_id,
            Post.author_id == current_user.id
        )
    )

    if not post:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Post not found"
        )

    return post

@router.put("/{post_id}", response_model=PostResponse)
def update_post(
    post_id: int,
    post_data: PostUpdate,
    db: Session = Depends(get_db),
    current_user=Depends(get_current_user)
):
    post = db.scalar(
        select(Post).where(
            Post.id == post_id,
            Post.author_id == current_user.id
        )
    )

    if not post:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Post not found"
        )

    update_data = post_data.model_dump(exclude_unset=True)

    for key, value in update_data.items():
        setattr(post, key, value)

    db.commit()
    db.refresh(post)

    return post

@router.delete("/{post_id}", status_code=status.HTTP_204_NO_CONTENT)
def delete_post(
    post_id: int,
    db: Session = Depends(get_db),
    current_user=Depends(get_current_user)
):
    post = db.scalar(
        select(Post).where(
            Post.id == post_id,
            Post.author_id == current_user.id
        )
    )

    if not post:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Post not found"
        )

    db.delete(post)
    db.commit()

    return None