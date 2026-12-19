from jose import jwt
from app.utils.security import create_access_token
from app.config import settings

token = create_access_token({'sub':'1'})

print('Generated JWT:')
print(token)

payload = jwt.decode(token, settings.JWT_SECRET_KEY,algorithms=[settings.JWT_ALGORITHM])

# print("\nDecoded payload:")
# print(payload)
# print("\nUser ID:", payload['sub'])

print("Generated Token:", token)
print("Decoded Payload:", payload)