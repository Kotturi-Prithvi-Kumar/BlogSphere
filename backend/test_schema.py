from app.schemas.user import UserCreate


def test_user_create_schema():
    user = UserCreate(
        username="Prithvi",
        email="prithvi@example.com",
        password="12345678"
    )

    assert user.username == "Prithvi"
    assert user.email == "prithvi@example.com"
    assert user.password == "12345678"


def test_user_schema_excludes_password():
    user = UserCreate(
        username="Prithvi",
        email="prithvi@example.com",
        password="12345678"
    )

    user_data = user.model_dump(exclude={"password"})

    assert "password" not in user_data
    assert user_data["username"] == "Prithvi"
    assert user_data["email"] == "prithvi@example.com"