from app.utils.security import hash_password, verify_password


def test_password_hashing():
    password = "ILoveYourMom"

    hashed = hash_password(password)

    assert hashed != password
    assert isinstance(hashed, str)


def test_correct_password_verification():
    password = "ILoveYourMom"

    hashed = hash_password(password)

    assert verify_password(password, hashed) is True


def test_incorrect_password_verification():
    password = "ILoveYourMom"

    hashed = hash_password(password)

    assert verify_password("WrongPassword", hashed) is False