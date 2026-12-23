from pydantic import BaseModel, ConfigDict, Field
from datetime import datetime

from pydantic import BaseModel, ConfigDict, Field, field_validator
from datetime import datetime


class PostCreate(BaseModel):
    title: str = Field(min_length=1, max_length=200)
    content: str = Field(min_length=1)
    published: bool = False

    @field_validator("title", "content")
    @classmethod
    def validate_not_blank(cls, value):
        if not value.strip():
            raise ValueError("Field cannot contain only whitespace")
        return value


class PostUpdate(BaseModel):
    title: str | None = Field(default=None, min_length=1, max_length=200)
    content: str | None = Field(default=None, min_length=1)
    published: bool | None = None

    @field_validator("title", "content")
    @classmethod
    def validate_not_blank(cls, value):
        if value is not None and not value.strip():
            raise ValueError("Field cannot contain only whitespace")
        return value


class PostResponse(BaseModel):
    id: int
    title: str
    content: str
    published: bool
    author_id: int
    created_at: datetime
    updated_at: datetime

    model_config = ConfigDict(from_attributes=True)
