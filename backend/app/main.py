
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.routers import auth, posts

app = FastAPI(
    title="BlogSphere",
    description="A Full-stack blogging platform",
    version="1.0.0"
)

# CORS configuration
app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5173",
        "http://127.0.0.1:5173",
        "https://blog-sphere-frontend-five.vercel.app"
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/")
def root():
    return {"Message": "Welcome to BlogSphere API"}

@app.get("/health")
def health_check():
    return {"Status": "Healthy"}

app.include_router(auth.router)
app.include_router(posts.router)
