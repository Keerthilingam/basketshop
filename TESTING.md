# QuickCommerce MVP - Complete Setup & Testing Guide

> **This is a production-level Quick Commerce platform (Zepto/Blinkit clone) built with modern technologies for a portfolio.**

## 📋 Table of Contents
1. [Architecture Overview](#architecture-overview)
2. [Prerequisites](#prerequisites)
3. [Environment Setup](#environment-setup)
4. [Backend Setup](#backend-setup)
5. [Frontend Setup](#frontend-setup)
6. [Database Seed](#database-seed)
7. [Running the Application](#running-the-application)
8. [Testing Complete Flow](#testing-complete-flow)
9. [Project Structure](#project-structure)

---

## 🏗️ Architecture Overview

### **Three-Tier Architecture**
```
┌─────────────────────────────────────────────────────┐
│         FRONTEND (React + Vite)                     │
│  - React Components with Redux State Management    │
│  - Tailwind CSS for styling                        │
│  - React Router for navigation                     │
│  - Axios for API calls                             │
└───────────┬─────────────────────────────────────────┘
            │ HTTP REST API
┌───────────▼─────────────────────────────────────────┐
│         BACKEND (Express.js)                        │
│  - Express.js Server (Port 5000)                   │
│  - JWT Authentication                              │
│  - Error Handling & Validation                      │
│  - Business Logic Controllers                       │
└───────────┬─────────────────────────────────────────┘
            │ MongoDB Queries
┌───────────▼─────────────────────────────────────────┐
│         DATABASE (MongoDB)                          │
│  - MongoDB Community Server                         │
│  - Mongoose ODM for schema validation               │
│  - Collections: Users, Products, Orders            │
└─────────────────────────────────────────────────────┘
```

### **Data Flow Example: Creating Order**
```
React Component (Checkout.jsx)
    ↓ dispatch(createOrder(orderData))
Redux Action (orderSlice.js)
    ↓ axios.post('/api/orders', orderData, {header: token})
Express Controller (orderController.js)
    ↓ verify stock, calculate price, save to DB
MongoDB (Order.model)
    ↓ returns created order
Redux State updated
    ↓ component receives data and navigates
```

---

## ✅ Prerequisites

### **Required Software**
- **Node.js**: v18.10.0 or higher ([Download](https://nodejs.org))
- **MongoDB**: Community Edition ([Download](https://www.mongodb.com/try/download/community))
- **Git**: For version control ([Download](https://git-scm.com))
- **VS Code**: Code editor ([Download](https://code.visualstudio.com))

### **Verify Installation**
```powershell
# Check Node.js version
node --version
# Expected: v18.10.0 or higher

# Check npm version
npm --version
# Expected: 8.0.0 or higher

# Check MongoDB service (Windows)
# Start menu → Services → MongoDB Server (should be Running)
```

---

## 🔧 Environment Setup

### **1. Backend Environment (.env)**

Create `.env` file in `backend/` folder:
```env
PORT=5000
NODE_ENV=development
MONGO_URI=mongodb://localhost:27017/basketshop
JWT_SECRET=c50056b6d590d43edcd3f9ff44b2d553a004ceff9128a85d0f938bd86a96f27d643fba4f5a2d173b3988d76b9941b07b6cae41112e8909ce484eaa271f0eee4e
FRONTEND_URL=http://localhost:3000

# Optional - for Google OAuth (skip for MVP)
GOOGLE_CLIENT_ID=your_google_client_id
GOOGLE_CLIENT_SECRET=your_google_client_secret

# Optional - for payments (skip for MVP)
RAZORPAY_KEY_ID=your_razorpay_key
RAZORPAY_KEY_SECRET=your_razorpay_secret
```

### **2. Frontend Environment (.env)**

Create `.env` file in `frontend/` folder:
```env
VITE_API_URL=http://localhost:5000/api
```

---

## 📦 Backend Setup

### **Step 1: Install Dependencies**
```powershell
# Navigate to backend
cd backend

# Install all packages
npm install

# This installs:
# - Express.js: Web framework
# - Mongoose: MongoDB ODM
# - jsonwebtoken: JWT authentication
# - bcryptjs: Password hashing
# - dotenv: Environment variables
# - cors, helmet: Security middleware
# - morgan: HTTP logging
# - express-async-handler: Async error handling
```

### **Step 2: Start MongoDB Server**
```powershell
# Method 1: Using Windows Services (Recommended)
# 1. Press Win + R
# 2. Type 'services.msc' and press Enter
# 3. Find "MongoDB Server" in the list
# 4. Right-click → Start

# Method 2: Using Terminal
# In a new PowerShell window:
mongod

# You should see: "waiting for connections on port 27017"
# Keep this window open!
```

### **Step 3: Verify Backend Setup**
```powershell
# From backend folder
npm start

# You should see:
# ✓ Server running on port 5000
# ✓ MongoDB connected successfully
# ✓ Listening on http://localhost:5000
```

---

## ⚛️ Frontend Setup

### **Step 1: Install Dependencies**
```powershell
# Navigate to frontend
cd frontend

# Install all packages
npm install

# This installs:
# - React 18: UI library
# - Vite: Development server
# - Redux Toolkit: State management
# - React Router: Navigation
# - Tailwind CSS: Styling
# - Axios: HTTP client
# - Lucide React: Icons
# - React Toastify: Notifications
```

### **Step 2: Verify Frontend Setup**
```powershell
# From frontend folder
npm run dev

# You should see:
# ✓ Local: http://localhost:5173
# ✓ Vite dev server running
```

---

## 🌱 Database Seed

### **Why Seed Data?**
- Quickly test the application without manual data entry
- Create sample products across all categories
- Set up test users (admin & regular user)
- Populate the database with realistic data

### **Run Seed Script**
```powershell
# From backend folder
# Make sure MongoDB is running!

node scripts/seed.js

# Output should be:
# ✓ Connected to MongoDB
# ✓ Cleared existing data
# ✓ Created 2 users
#   - Admin: admin@basketshop.com / Admin@123
#   - User: john@example.com / User@123
# ✓ Created 15 products
```

### **What Gets Created**
```
Users (2):
├── Admin User (admin@basketshop.com)
│   └── Role: admin
│   └── Can view dashboard, stats
└── John Doe (john@example.com)
    └── Role: user
    └── Regular customer

Products (15):
├── Fruits (Apples, Bananas, Mangoes)
├── Vegetables (Tomatoes, Carrots, Onions)
├── Dairy (Milk, Yogurt, Cheese)
├── Bakery (Bread, Croissants)
├── Beverages (Orange Juice)
├── Snacks (Potato Chips)
├── Household (Dish Soap)
└── Personal Care (Toothpaste)
```

---

## 🚀 Running the Application

### **Terminal Setup - Option 1: Two Separate Windows**

**Window 1 - Backend Server:**
```powershell
cd backend
npm start
# Terminal should show: Server running on port 5000
```

**Window 2 - Frontend Development Server:**
```powershell
cd frontend
npm run dev
# Terminal should show: http://localhost:5173
```

### **Terminal Setup - Option 2: VS Code Integrated Terminal**

**Method A: Side-by-Side Splits**
1. Open VS Code with the project folder
2. Press ``Ctrl + ` `` to open terminal
3. Split terminal: Click the split button or press `Ctrl + Shift + 5`
4. In terminal 1: `cd backend && npm start`
5. In terminal 2: `cd frontend && npm run dev`

**Method B: Sequential with Waits**
```powershell
# Terminal 1
cd backend && npm start
# Wait 5 seconds for server to start

# Open new terminal (Ctrl + Shift + `)
cd frontend && npm run dev
```

---

## ✅ Testing Complete Flow

### **Test 1: User Registration**
```
1. Go to http://localhost:5173
2. Click "Register" button in header
3. Fill form:
   - Name: Test User
   - Email: test@example.com
   - Phone: 9876543210
   - Password: Test@123
4. Submit form
5. Expected: 
   ✓ "Registration successful" toast
   ✓ Redirect to home page
   ✓ User logged in (header shows user menu)
```

**What Happens Behind the Scenes:**
- Frontend: `Register.jsx` collects form data
- Redux: `authSlice.register()` async thunk dispatched
- Backend: `authController.register()` receives request
- Database: New User document created with hashed password (bcryptjs)
- JWT token generated and sent back
- localStorage: User data persisted

---

### **Test 2: User Login**
```
1. Go to http://localhost:5173/login
2. Login with seeded admin user:
   - Email: admin@basketshop.com
   - Password: Admin@123
3. Expected:
   ✓ "Login successful" toast
   ✓ Redirect to home
   ✓ Header shows "Admin User" in profile menu
   ✓ Admin Dashboard link visible
```

**Test 3 - Try Regular User:**
```
Email: john@example.com
Password: User@123
# Should show normal user menu (no admin features)
```

---

### **Test 3: Product Listing & Filtering**
```
1. After login, click "Products" or "Shop Now" button
2. Features to test:

A. FILTERING:
   - Category dropdown: Select "Fruits"
   - Result: Only shows Apples, Bananas, Mangoes
   - Category dropdown: Select "Dairy"
   - Result: Shows Milk, Yogurt, Cheese

B. SEARCH:
   - Type "Milk" in search box
   - Result: Only "Whole Milk" product shown
   - Clear and type "bread"
   - Result: Shows Bread and Croissants

C. PAGINATION:
   - If > 12 products: "Next" button active
   - Page numbers shown: 1, 2, 3...
   - Click page 2: Products list updates

D. SORTING (if implemented):
   - Sort by price: ascending/descending
   - Sort by rating: highest first
```

**API Requests Made:**
```
GET /api/products?category=fruits&page=1&limit=12
# Database query with filters:
# Product.find({ category: 'fruits' })
#   .populate('seller')
#   .limit(12)
#   .skip(0)
```

---

### **Test 4: Product Details & Reviews**
```
1. Click on any product (e.g., "Fresh Apples")
2. Expected sections:
   - Large product image
   - Product name & price
   - Original price (crossed out) if on discount
   - Discount percentage (e.g., "20% OFF")
   - Stock status: "50 in stock"
   - Description: Full product details
   - Category, Unit, Rating

3. Test Reviews:
   - If not logged in: "Please login to add a review" message
   - After login: Review form appears
   - Add review: Select rating (stars), write comment, submit
   - Expected: ✓ Review added, ✓ Average rating updated

4. Test Add to Cart:
   - Change quantity to 2
   - Click "Add to Cart"
   - Expected: ✓ "Added to cart" toast, ✓ Cart badge updated in header
```

**Database Queries:**
```
GET /api/products/:id
# Response includes:
{
  _id: "...",
  name: "Fresh Apples",
  price: 120,
  stock: 50,
  reviews: [
    {
      user: { name: "John" },
      rating: 5,
      comment: "Great quality!"
    }
  ],
  averageRating: 4.5
}
```

---

### **Test 5: Shopping Cart**
```
1. After adding products, click cart icon in header
2. Expected display:
   - Product image, name, price
   - Quantity controls (-, number, +)
   - Remove button (trash icon)
   - Product total price

3. Modify quantities:
   - Click + button: quantity increases
   - Click - button: quantity decreases (min 1)
   - Manual input: Type number and update

4. Order Summary (right sidebar):
   - Subtotal: Sum of (price × quantity)
   - Tax (10%): Automatically calculated
   - Shipping:
     * If subtotal > ₹500: FREE
     * Otherwise: ₹50
   - Total: Calculated sum

5. Buttons:
   - "Proceed to Checkout": Go to checkout page
   - "Continue Shopping": Return to products
   - "Clear Cart": Empty all items

6. localStorage Test:
   - Add 3 products to cart
   - Refresh page (F5)
   - Expected: ✓ Cart items still there (persisted)
```

**Redux State Flow:**
```
cartSlice.addToCart(product)
  ↓ adds to cartItems array
  ↓ saves to localStorage: localStorage.setItem('cart', JSON.stringify(state))
  ↓ component re-renders with updated cart count
```

---

### **Test 6: Checkout & Order Creation**
```
1. From cart, click "Proceed to Checkout"
2. Fill Shipping Address:
   - Street: "123 Main Street"
   - City: "New York"
   - State: "NY"
   - Zip Code: "10001"
   - Country: "India" (prefilled)

3. Payment Method:
   - Select: "Cash on Delivery (COD)"
   - (Razorpay disabled - future feature)

4. Order Summary displays:
   - All items in order
   - Itemized breakdown
   - Total cost with taxes

5. Click "Place Order":
   - Expected: ✓ "Order placed successfully" toast
   - Redirect to /orders/:id page
   - Cart cleared
   - localStorage: Cart emptied

6. Order Detail Page shows:
   - Order status: "pending"
   - Shipping address
   - Payment method: COD
   - Order items with individual prices
   - Tracking number (if generated)
```

**Backend Processing:**
```
POST /api/orders
1. Validate cart not empty
2. Verify each product exists and has stock
3. Decrement product.stock for each item
4. Calculate: totalPrice = itemsPrice + (itemsPrice × 0.10) + shipping
5. Create Order document with status: "pending"
6. Return created order with _id
7. Frontend redirects to /orders/{_id}
```

---

### **Test 7: Order History**
```
1. After order created, go to header → "Orders"
2. Expected: Order table showing:
   - Order ID (shortened)
   - Date placed
   - Number of items
   - Order status badge (pending=yellow)
   - Total amount
   - Right arrow icon

3. Click on any order:
   - Shows full order details
   - All items, shipping info
   - Payment status

4. Multiple Orders Test:
   - Create 2-3 different orders
   - All appear in history list
   - Can click each to view details
```

---

### **Test 8: Admin Dashboard**
```
1. Login with admin account:
   - Email: admin@basketshop.com
   - Password: Admin@123

2. Click "Admin" button in header dropdown
3. Admin Dashboard shows:

   A. STATISTICS CARDS:
   - Total Orders: (count from DB)
   - Total Revenue: (sum of all order.totalPrice)
   - Total Users: (count of users)
   - Pending Orders: (count of status=pending)

   B. RECENT ORDERS TABLE:
   - Order ID, Customer, Items, Amount
   - Status badge
   - Date placed
   - Shows last 10 orders

   C. TABS:
   - Overview: Statistics dashboard
   - Orders: Order status breakdown (pie/bar chart data)
   - Products: Product management (coming soon)

4. Order Status Breakdown:
   - Shows count for each status:
   - pending, confirmed, preparing, out-for-delivery
   - delivered, cancelled
```

**Admin API Endpoint:**
```
GET /api/orders/admin/stats
Response:
{
  totalOrders: 5,
  totalRevenue: 2450.50,
  totalUsers: 10,
  ordersByStatus: {
    pending: 2,
    confirmed: 1,
    delivered: 2,
    cancelled: 0
  },
  recentOrders: [...]
}
```

---

### **Test 9: Authentication Flow**
```
A. SESSION PERSISTENCE:
   1. Login as user
   2. Refresh page (F5)
   - Expected: ✓ Still logged in
   - Header shows user menu (not login button)
   - Why: localStorage stores user token

B. LOGOUT:
   1. Click user menu in header
   2. Click "Logout"
   - Expected: ✓ Redirected to home
   - localStorage cleared
   - Header shows "Login / Register" buttons

C. PROTECTED ROUTES:
   1. Without login, go to: http://localhost:5173/checkout
   - Expected: Redirected to /login
   2. Try /orders URL without login
   - Expected: Redirected to /login
   3. Try /admin/* without admin role
   - Expected: Redirected to home page

D. JWT TOKEN TEST:
   1. Open DevTools: F12 → Application → localStorage
   2. See user object: { id, name, email, token, role }
   3. Token format: eyJhbGc... (JWT base64 encoded)
```

---

## 📁 Project Structure

### **Backend Structure**
```
backend/
├── config/
│   └── db.js                 # MongoDB connection
├── controllers/
│   ├── authController.js     # Register, Login, Logout, getProfile
│   ├── productController.js  # CRUD products, search, filter, reviews
│   └── orderController.js    # Create order, fetch, update status, stats
├── middleware/
│   ├── authMiddleware.js     # JWT verification
│   └── errorMiddleware.js    # Global error handler
├── models/
│   ├── User.js              # User schema with password hashing
│   ├── Product.js           # Product schema with indexes
│   └── Order.js             # Order schema with lifecycle
├── routes/
│   ├── authRoutes.js        # Auth endpoints
│   ├── productRoutes.js     # Product endpoints
│   └── orderRoutes.js       # Order endpoints
├── utils/
│   └── (utility functions)
├── scripts/
│   └── seed.js              # Database seeding script
├── .env                     # Environment variables
├── server.js                # Express app configuration
└── package.json             # Dependencies
```

### **Frontend Structure**
```
frontend/
├── src/
│   ├── components/
│   │   ├── Header.jsx       # Navigation header
│   │   └── Footer.jsx       # Footer component
│   ├── pages/
│   │   ├── Home.jsx         # Landing page
│   │   ├── Login.jsx        # Login form
│   │   ├── Register.jsx     # Registration form
│   │   ├── ProductList.jsx  # Product listing with filters
│   │   ├── ProductDetail.jsx # Single product view
│   │   ├── Cart.jsx         # Shopping cart
│   │   ├── Checkout.jsx     # Order placement
│   │   ├── OrderHistory.jsx # User orders list
│   │   ├── OrderDetail.jsx  # Single order view
│   │   ├── Profile.jsx      # User profile
│   │   ├── AdminDashboard.jsx # Admin statistics
│   │   └── NotFound.jsx     # 404 page
│   ├── slices/
│   │   ├── authSlice.js     # Auth state & API calls
│   │   ├── productSlice.js  # Products state
│   │   ├── cartSlice.js     # Cart with localStorage
│   │   └── orderSlice.js    # Orders state
│   ├── App.jsx              # Main app with routes
│   ├── main.jsx             # Entry point
│   ├── store.js             # Redux configuration
│   ├── App.css
│   └── index.css
├── .env                     # Environment variables
├── vite.config.js          # Vite configuration
├── tailwind.config.js      # Tailwind CSS config
└── package.json            # Dependencies
```

---

## 🔐 Security Features Implemented

1. **Password Hashing**: bcryptjs with 10 salt rounds
2. **JWT Authentication**: 30-day token expiry
3. **HTTP-only Cookies**: For sensitive token storage
4. **CORS**: Only allows frontend URL
5. **Rate Limiting**: 100 requests per 15 minutes per IP
6. **Security Headers**: Helmet.js middleware
7. **Input Validation**: Mongoose schema validation
8. **Error Handling**: No sensitive data leaked in errors
9. **Authorization Checks**: Role-based access control
10. **SQL Injection Prevention**: Mongoose parameterized queries

---

## 🧪 Common Testing Issues & Solutions

### **Issue 1: "MongoDB connection failed"**
```
Solution:
1. Check if MongoDB is running: Services.msc
2. Verify connection string in .env
3. Try: mongod command in new terminal
4. MongoDB should be on localhost:27017
```

### **Issue 2: "CORS error" when fetching products**
```
Solution:
1. Check FRONTEND_URL in .env matches actual frontend URL
2. Backend should have: origin: http://localhost:3000 (or :5173)
3. Restart backend server after changing .env
```

### **Issue 3: "Cannot find module" error**
```
Solution:
1. Run: npm install (in that directory)
2. Delete node_modules and package-lock.json
3. Run: npm install again
```

### **Issue 4: "Token undefined" after login**
```
Solution:
1. Check localStorage: DevTools → Application → Storage
2. Verify JWT_SECRET in .env is set
3. Backend might not be setting token in response
```

### **Issue 5: Cart items disappear on refresh**
```
Solution:
1. localStorage might be disabled
2. Check if cartSlice properly saves to localStorage
3. Verify browser allows localStorage
```

---

## 📊 Performance Tips

1. **Lazy load images**: Add image optimization
2. **Pagination**: Limit products to 12 per page
3. **Caching**: Use Redux for product data
4. **Database indexes**: Already added on category, price, search
5. **Compression**: Express middleware enabled
6. **Code splitting**: Vite automatically splits chunks

---

## 🚀 Production Deployment

### **Before Deploying:**
1. Change NODE_ENV=production
2. Set strong JWT_SECRET
3. Use production MongoDB URI (MongoDB Atlas)
4. Enable HTTPS/SSL
5. Set FRONTEND_URL to actual domain
6. Remove console.logs from production code

### **Deployment Platforms:**
- **Frontend**: Vercel, Netlify
- **Backend**: Heroku, Railway, Render
- **Database**: MongoDB Atlas

---

## 📚 Learning Resources

- [Express.js Documentation](https://expressjs.com)
- [MongoDB University](https://learn.mongodb.com)
- [React Documentation](https://react.dev)
- [Redux Toolkit Guide](https://redux-toolkit.js.org)
- [JWT.io](https://jwt.io) - Token debugger

---

## ✨ Features Summary

### ✅ Implemented
- User authentication (register, login, logout)
- Product listing with search & filtering
- Product details with reviews
- Shopping cart with persistence
- Order checkout
- Order history viewing
- Admin dashboard with statistics
- Stock management
- JWT-based security

### 🔄 Future Enhancements
- Payment gateway integration (Razorpay, Stripe)
- Real-time notifications (Socket.io)
- Order tracking with GPS
- Wishlist functionality
- Product recommendations
- Advanced admin features (product management CRUD)
- Mobile app (React Native)
- Caching with Redis
- Email notifications

---

**Happy Testing! 🎉**
