from sqlalchemy import create_engine, URL
from sqlalchemy.orm import sessionmaker, declarative_base
from app.config import settings

DATABASE_URL = URL.create(drivername='postgresql+psycopg',
                        username=settings.DB_USER,
                        password=settings.DB_PASSWORD,
                        host=settings.DB_HOST,
                        port=settings.DB_PORT,
                        database=settings.DB_NAME
                        )

engine = create_engine(
    DATABASE_URL,
    echo=True,
    pool_pre_ping=True)

SessionLocal = sessionmaker(autocommit = False,
                            autoflush = False,
                            bind = engine)


def get_db():
    db = SessionLocal()

    try: 
        yield db

    finally:
        db.close()

Base = declarative_base()