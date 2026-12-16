from app.database import Base, engine
from app.models import User, Post

print("Creating database tables..")

Base.metadata.create_all(bind=engine)

print('Database table are created successfully')