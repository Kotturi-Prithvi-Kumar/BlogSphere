from app.utils.security import (hash_password,verify_password)

password = 'ILoveYourMom'

hashed = hash_password(password)

print('Original:',password)
print('Hashed:', hashed)

print("Correct password:",verify_password(password, hashed))

print("Incorrect password:", verify_password('WorngPassword',hashed))