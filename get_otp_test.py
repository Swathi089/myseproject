from pymongo import MongoClient
from dotenv import load_dotenv
import os

load_dotenv()
mongo_uri = os.getenv('MONGO_URI', 'mongodb://localhost:27017/local_service_platform')
client = MongoClient(mongo_uri)
db = client.get_default_database()
if db is None:
    db = client['local_service_platform']
users = db['users']

user = users.find_one({'email': 'testuser@example.com'})
if user:
    otp = user.get('otp', 'No OTP found')
    print(f'OTP: {otp}')
    print(f'User: {user.get("name")}')
    print(f'Verified: {user.get("verified")}')
else:
    print('User not found')
    # List all users
    all_users = list(users.find())
    print(f'Total users: {len(all_users)}')
    for u in all_users:
        print(f'  - {u.get("email")}')
