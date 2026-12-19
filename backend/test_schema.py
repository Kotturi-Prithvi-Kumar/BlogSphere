from app.schemas.user import UserCreate

user = UserCreate(username="Prithvi",
                email="prithvi@example.com",
                password="12345678")

print(user)
print(user.model_dump(exclude={'password'}))