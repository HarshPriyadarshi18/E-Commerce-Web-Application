# API Documentation

## Base URL

```
http://localhost:5000/api
```

## Authentication

Include JWT token in Authorization header:
```
Authorization: Bearer <token>
```

---

## Authentication Endpoints

### Register User

**POST** `/auth/register`

Request:
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "password123"
}
```

Response (201):
```json
{
  "message": "User registered successfully",
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "id": "507f1f77bcf86cd799439011",
    "name": "John Doe",
    "email": "john@example.com"
  }
}
```

### Login User

**POST** `/auth/login`

Request:
```json
{
  "email": "john@example.com",
  "password": "password123"
}
```

Response (200):
```json
{
  "message": "Login successful",
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "id": "507f1f77bcf86cd799439011",
    "name": "John Doe",
    "email": "john@example.com"
  }
}
```

### Get User Profile

**GET** `/auth/profile`

Headers:
```
Authorization: Bearer <token>
```

Response (200):
```json
{
  "_id": "507f1f77bcf86cd799439011",
  "name": "John Doe",
  "email": "john@example.com",
  "phone": "+91 1234567890",
  "address": "123 Main St, City",
  "createdAt": "2024-01-15T10:30:00Z"
}
```

### Update User Profile

**PUT** `/auth/profile`

Headers:
```
Authorization: Bearer <token>
Content-Type: application/json
```

Request:
```json
{
  "name": "John Doe Updated",
  "phone": "+91 9876543210",
  "address": "456 New St, City"
}
```

Response (200):
```json
{
  "message": "Profile updated successfully",
  "user": { ... }
}
```

---

## Product Endpoints

### Get All Products

**GET** `/products`

Response (200):
```json
[
  {
    "_id": "507f1f77bcf86cd799439011",
    "name": "Wireless Headphones",
    "description": "High-quality wireless headphones",
    "price": 4999,
    "category": "Electronics",
    "stock": 15,
    "image": "url_to_image",
    "rating": 4.5,
    "reviews": []
  }
]
```

### Get Product by ID

**GET** `/products/:id`

Response (200):
```json
{
  "_id": "507f1f77bcf86cd799439011",
  "name": "Wireless Headphones",
  "description": "High-quality wireless headphones",
  "price": 4999,
  "category": "Electronics",
  "stock": 15,
  "image": "url_to_image",
  "rating": 4.5,
  "reviews": []
}
```

### Search Products

**GET** `/products/search?query=headphones&category=Electronics`

Query Parameters:
- `query` (optional): Search term
- `category` (optional): Category filter

Response (200): Array of matching products

### Create Product (Admin)

**POST** `/products`

Headers:
```
Authorization: Bearer <token>
Content-Type: application/json
```

Request:
```json
{
  "name": "New Product",
  "description": "Product description",
  "price": 999,
  "category": "Electronics",
  "stock": 50,
  "image": "url_to_image"
}
```

Response (201): Created product object

### Update Product (Admin)

**PUT** `/products/:id`

Headers:
```
Authorization: Bearer <token>
Content-Type: application/json
```

Request:
```json
{
  "price": 1299,
  "stock": 30
}
```

Response (200): Updated product object

### Delete Product (Admin)

**DELETE** `/products/:id`

Headers:
```
Authorization: Bearer <token>
```

Response (200):
```json
{
  "message": "Product deleted successfully"
}
```

---

## Cart Endpoints

### Get Cart

**GET** `/cart`

Headers:
```
Authorization: Bearer <token>
```

Response (200):
```json
{
  "_id": "507f1f77bcf86cd799439011",
  "userId": "507f1f77bcf86cd799439012",
  "items": [
    {
      "productId": "507f1f77bcf86cd799439013",
      "name": "Wireless Headphones",
      "price": 4999,
      "quantity": 2,
      "image": "url_to_image"
    }
  ],
  "totalPrice": 9998
}
```

### Add to Cart

**POST** `/cart/add`

Headers:
```
Authorization: Bearer <token>
Content-Type: application/json
```

Request:
```json
{
  "productId": "507f1f77bcf86cd799439013",
  "quantity": 1
}
```

Response (200): Updated cart object

### Remove from Cart

**POST** `/cart/remove`

Headers:
```
Authorization: Bearer <token>
Content-Type: application/json
```

Request:
```json
{
  "productId": "507f1f77bcf86cd799439013"
}
```

Response (200): Updated cart object

### Update Cart Item

**PUT** `/cart/update`

Headers:
```
Authorization: Bearer <token>
Content-Type: application/json
```

Request:
```json
{
  "productId": "507f1f77bcf86cd799439013",
  "quantity": 3
}
```

Response (200): Updated cart object

### Clear Cart

**DELETE** `/cart/clear`

Headers:
```
Authorization: Bearer <token>
```

Response (200): Cleared cart object

---

## Order Endpoints

### Get User Orders

**GET** `/orders`

Headers:
```
Authorization: Bearer <token>
```

Response (200): Array of user's orders

### Get Order by ID

**GET** `/orders/:id`

Headers:
```
Authorization: Bearer <token>
```

Response (200): Order object

### Create Order

**POST** `/orders`

Headers:
```
Authorization: Bearer <token>
Content-Type: application/json
```

Request:
```json
{
  "shippingAddress": "123 Main St, City",
  "paymentMethod": "COD"
}
```

Response (201):
```json
{
  "_id": "507f1f77bcf86cd799439011",
  "userId": "507f1f77bcf86cd799439012",
  "items": [...],
  "totalAmount": 9998,
  "status": "pending",
  "shippingAddress": "123 Main St, City",
  "paymentMethod": "COD",
  "createdAt": "2024-01-15T10:30:00Z"
}
```

### Update Order Status (Admin)

**PUT** `/orders/:id/status`

Headers:
```
Authorization: Bearer <token>
Content-Type: application/json
```

Request:
```json
{
  "status": "shipped"
}
```

Valid status values: `pending`, `confirmed`, `shipped`, `delivered`

Response (200): Updated order object

### Cancel Order

**POST** `/orders/:id/cancel`

Headers:
```
Authorization: Bearer <token>
```

Response (200): Cancelled order object

---

## Error Responses

### 400 Bad Request
```json
{
  "error": "Invalid input"
}
```

### 401 Unauthorized
```json
{
  "error": "No token provided" / "Invalid token"
}
```

### 403 Forbidden
```json
{
  "error": "Not authorized"
}
```

### 404 Not Found
```json
{
  "error": "Resource not found"
}
```

### 500 Internal Server Error
```json
{
  "error": "Something went wrong"
}
```
