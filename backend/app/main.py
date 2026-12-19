from fastapi import FastAPI
from app.routers import auth, posts

app = FastAPI(
    title='BlogSphere',
    description='A Full-stack blogging platform',
    version='1.0.0'
)

@app.get('/')
def root():
    return{'Message':'Welcome to BlogSphere API'}

@app.get('/health')
def health_check():
    return{'Status':'Healthy'}


app.include_router(auth.router)
app.include_router(posts.router)