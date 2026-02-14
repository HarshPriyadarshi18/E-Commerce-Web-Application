# ShopHub - E-Commerce Web Application

A full-stack e-commerce platform built with Node.js, Express.js, MongoDB, and a responsive frontend using HTML5, CSS3, and JavaScript with Bootstrap.

## 📋 Features

- **User Authentication**: Secure registration and login with JWT tokens
- **Product Management**: Browse, search, and filter products by category
- **Shopping Cart**: Add/remove items, update quantities, view totals
- **Order Management**: Place orders, view order history, track status
- **User Profile**: Manage user information and view past orders
- **Responsive Design**: Works seamlessly on desktop, tablet, and mobile devices
- **RESTful API**: Comprehensive REST APIs for all operations
- **Security**: JWT-based authentication, password hashing with bcrypt

## 🛠️ Technology Stack

### Backend
- **Node.js** - JavaScript runtime
- **Express.js** - Web framework
- **MongoDB** - NoSQL database
- **JWT** - Authentication
- **Bcryptjs** - Password hashing
- **Mongoose** - MongoDB ODM
- **CORS** - Cross-origin requests

### Frontend
- **HTML5** - Markup
- **CSS3** - Styling with custom animations
- **JavaScript** - Dynamic functionality
- **Bootstrap 5** - Responsive framework

## 📁 Project Structure

```
ecom/
├── backend/
│   ├── models/
│   │   ├── User.js
│   │   ├── Product.js
│   │   ├── Cart.js
│   │   └── Order.js
│   ├── controllers/
│   │   ├── authController.js
│   │   ├── productController.js
│   │   ├── cartController.js
│   │   └── orderController.js
│   ├── routes/
│   │   ├── auth.js
│   │   ├── products.js
│   │   ├── cart.js
│   │   └── orders.js
│   ├── middleware/
│   │   └── auth.js
│   ├── server.js
│   ├── package.json
│   └── .env.example
├── frontend/
│   ├── index.html
│   ├── css/
│   │   └── style.css
│   ├── js/
│   │   └── app.js
│   └── assets/
└── README.md
```

## 🚀 Getting Started

### Prerequisites
- Node.js (v14 or higher)
- MongoDB (local or Atlas)
- npm or yarn

### Backend Setup

1. Navigate to backend directory:
```bash
cd backend
```

2. Install dependencies:
```bash
npm install
```

3. Create `.env` file from `.env.example`:
```bash
cp .env.example .env
```

4. Update `.env` with your configuration:
```
PORT=5000
MONGODB_URI=mongodb://localhost:27017/ecommerce
JWT_SECRET=your_secret_key_here
NODE_ENV=development
```

5. Start the server:
```bash
npm start
# or with nodemon for development
npm run dev
```

The backend server will run on `http://localhost:5000`

### Frontend Setup

1. Navigate to frontend directory:
```bash
cd frontend
```

2. Open `index.html` in your browser or serve it using a local server:
```bash
# Using Python
python -m http.server 8000

# Or using Node.js http-server
npx http-server
```

The frontend will be available at `http://localhost:8000` (or your configured port)

## 📚 API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/profile` - Get user profile (protected)
- `PUT /api/auth/profile` - Update user profile (protected)

### Products
- `GET /api/products` - Get all products
- `GET /api/products/:id` - Get product by ID
- `GET /api/products/search?query=...` - Search products
- `POST /api/products` - Create product (protected)
- `PUT /api/products/:id` - Update product (protected)
- `DELETE /api/products/:id` - Delete product (protected)

### Cart
- `GET /api/cart` - Get cart (protected)
- `POST /api/cart/add` - Add to cart (protected)
- `POST /api/cart/remove` - Remove from cart (protected)
- `PUT /api/cart/update` - Update cart item (protected)
- `DELETE /api/cart/clear` - Clear cart (protected)

### Orders
- `GET /api/orders` - Get user orders (protected)
- `GET /api/orders/:id` - Get order details (protected)
- `POST /api/orders` - Create order (protected)
- `PUT /api/orders/:id/status` - Update order status (protected)
- `POST /api/orders/:id/cancel` - Cancel order (protected)

## 🔐 Authentication

The API uses JWT (JSON Web Tokens) for authentication. Include the token in request headers:

```bash
Authorization: Bearer <your_jwt_token>
```

## 📝 Sample Data

The application includes mock product data:
- Electronics (Headphones, Smart Watch, Phone Case)
- Fashion (T-Shirt, Jeans, Running Shoes)
- Home (Coffee Maker, Desk Lamp)

## 📱 Responsive Features

- Mobile-first design approach
- Responsive navigation with hamburger menu
- Touch-friendly buttons and inputs
- Optimized cart sidebar for all screen sizes
- Mobile-optimized product grid

## 🎨 Customization

### Colors
Edit `frontend/css/style.css` to customize colors:
```css
:root {
    --primary-color: #2c3e50;
    --secondary-color: #ffc107;
    --danger-color: #e74c3c;
    --success-color: #27ae60;
}
```

### Products
Add mock products in `frontend/js/app.js` `getMockProducts()` function or create through the API.

## 📦 Deployment

### Backend Deployment (Heroku)
1. Create Heroku account and install CLI
2. Run `heroku create`
3. Set environment variables: `heroku config:set JWT_SECRET=your_secret`
4. Deploy: `git push heroku main`

### Frontend Deployment (Netlify/Vercel)
1. Build the distribution: already static HTML/CSS/JS
2. Deploy the `frontend` folder to Netlify or Vercel

## 🐛 Known Limitations

- Image storage is using emoji placeholders (implement image upload for production)
- Payment gateway integration not implemented
- Admin panel not included (add for complete functionality)
- Email notifications not implemented

## 🔄 Future Enhancements

- [ ] Admin dashboard
- [ ] Payment gateway integration (Stripe/Razorpay)
- [ ] Email notifications
- [ ] Product reviews and ratings
- [ ] Wishlist feature
- [ ] Advanced filtering and sorting
- [ ] Inventory management
- [ ] Multi-currency support

## 📄 License

MIT License - feel free to use this project for learning and development.

## 👤 Author

Harsh Priyadarshi

## 📧 Contact

Email: harsh.priyadarshi@example.com
GitHub: [HarshPriyadarshi18](https://github.com/HarshPriyadarshi18)

---

**Note**: This is a learning project. For production use, implement proper security measures, error handling, and testing.
