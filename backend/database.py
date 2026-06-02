from pymongo import MongoClient

# MongoDB Connection
client = MongoClient("mongodb://localhost:27017")

# Database Name
db = client["used_books_db"]

# Collections
users_collection = db["users"]
books_collection = db["books"]
orders_collection = db["orders"]