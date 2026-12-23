from jose import jwt

from app.utils.security import create_access_token
from app.config import settings


def test_create_and_decode_access_token():
    # Generate a JWT token
    token = create_access_token({"sub": "1"})

    # Verify that a token was generated
    assert token is not None
    assert isinstance(token, str)

    # Decode the token
    payload = jwt.decode(
        token,
        settings.JWT_SECRET_KEY,
        algorithms=[settings.JWT_ALGORITHM]
    )

    # Verify the token payload
    assert payload["sub"] == "1"