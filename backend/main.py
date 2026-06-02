from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from database import users_collection, books_collection, orders_collection
import uuid

app = FastAPI()

# ---------------- CORS ----------------
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# ---------------- Models ----------------

class User(BaseModel):
    name: str
    email: str
    password: str
    role: str


class LoginUser(BaseModel):
    email: str
    password: str


class Book(BaseModel):
    title: str
    author: str
    price: str
    condition: str
    stock: int
    seller_id: str   # ✅ ADDED


class Order(BaseModel):
    user_id: str
    title: str
    price: str


class StockUpdate(BaseModel):
    stock: int


# ---------------- Routes ----------------

@app.get("/")
def home():
    return {"message": "Backend Running Successfully"}


# ---------------- Register ----------------
@app.post("/register")
def register(user: User):

    if users_collection.find_one({"email": user.email}):
        raise HTTPException(status_code=400, detail="Email Already Registered")

    user_id = str(uuid.uuid4())

    users_collection.insert_one({
        "user_id": user_id,
        "name": user.name,
        "email": user.email,
        "password": user.password,
        "role": user.role
    })

    return {"message": "User Registered Successfully", "user_id": user_id}


# ---------------- Login ----------------
@app.post("/login")
def login(user: LoginUser):

    existing_user = users_collection.find_one({
        "email": user.email,
        "password": user.password
    })

    if not existing_user:
        raise HTTPException(status_code=401, detail="Invalid Email or Password")

    return {
        "message": "Login Successful",
        "role": existing_user["role"],
        "user_id": existing_user["user_id"],
        "name": existing_user["name"]
    }


# ---------------- Add Book ----------------
@app.post("/add-book")
def add_book(book: Book):

    books_collection.insert_one({
        "title": book.title,
        "author": book.author,
        "price": book.price,
        "condition": book.condition,
        "stock": book.stock,
        "seller_id": book.seller_id   # ✅ ADDED
    })

    return {"message": "Book Added Successfully"}


# ---------------- Get Books ----------------
@app.get("/books")
def get_books():
    return list(books_collection.find({}, {"_id": 0}))


# ---------------- Place Order ----------------
@app.post("/place-order")
def place_order(order: Order):

    book = books_collection.find_one({"title": order.title})

    if not book:
        raise HTTPException(status_code=404, detail="Book not found")

    if book.get("stock", 0) <= 0:
        raise HTTPException(status_code=400, detail="Out of Stock")

    # 🔽 Reduce stock
    books_collection.update_one(
        {"title": order.title},
        {"$inc": {"stock": -1}}
    )

    orders_collection.insert_one({
        "order_id": str(uuid.uuid4()),
        "user_id": order.user_id,
        "title": order.title,
        "price": order.price,
        "status": "Order Placed"
    })

    return {"message": "Order Placed Successfully"}


# ---------------- Get User Orders ----------------
@app.get("/orders/{user_id}")
def get_orders(user_id: str):
    return list(
        orders_collection.find({"user_id": user_id}, {"_id": 0})
    )


# ---------------- Update Order Status ----------------
@app.put("/update-status/{order_id}")
def update_status(order_id: str):

    order = orders_collection.find_one({"order_id": order_id})

    if not order:
        raise HTTPException(status_code=404, detail="Order not found")

    status_flow = ["Order Placed", "Shipped", "Delivered"]
    current = order["status"]

    next_status = status_flow[min(status_flow.index(current) + 1, 2)]

    orders_collection.update_one(
        {"order_id": order_id},
        {"$set": {"status": next_status}}
    )

    return {"message": "Status Updated", "new_status": next_status}


# ================= ADMIN APIs =================

# ---------------- All Orders ----------------
@app.get("/admin/orders")
def get_all_orders():
    return list(orders_collection.find({}, {"_id": 0}))


# ---------------- All Books ----------------
@app.get("/admin/books")
def get_books_admin():
    return list(books_collection.find({}, {"_id": 0}))


# ---------------- All Users ----------------
@app.get("/admin/users")
def get_users():
    return list(users_collection.find({}, {"_id": 0}))


# ---------------- Update Stock ----------------
@app.put("/update-stock/{title}")
def update_stock(title: str, data: StockUpdate):

    if data.stock < 0:
        raise HTTPException(status_code=400, detail="Stock cannot be negative")

    result = books_collection.update_one(
        {"title": title},
        {"$set": {"stock": data.stock}}
    )

    if result.matched_count == 0:
        raise HTTPException(status_code=404, detail="Book not found")

    return {"message": "Stock updated", "stock": data.stock}


# ---------------- User Orders (Admin View) ----------------
@app.get("/admin/user-orders/{user_id}")
def get_user_orders(user_id: str):
    return list(
        orders_collection.find({"user_id": user_id}, {"_id": 0})
    )


# ---------------- User Books (Seller View) ----------------
@app.get("/admin/user-books/{user_id}")
def get_user_books(user_id: str):
    return list(
        books_collection.find({"seller_id": user_id}, {"_id": 0})
    )