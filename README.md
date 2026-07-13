# 🛒 QuickCommerce MVP - Production-Ready E-Commerce Platform

> **A full-stack Quick Commerce platform (Zepto/Blinkit clone) built with modern web technologies. Designed for portfolio demonstration of production-level development practices.**

![Status](https://img.shields.io/badge/status-production--ready-brightgreen)
![Node](https://img.shields.io/badge/node-18.10.0%2B-green)
![React](https://img.shields.io/badge/react-18.2.0-blue)
![MongoDB](https://img.shields.io/badge/mongodb-9.5.0-green)
![License](https://img.shields.io/badge/license-MIT-blue)

---

## 📖 Quick Start

```bash
# 1. Clone repository (already done)
# 2. Install dependencies
cd backend && npm install && cd ../frontend && npm install

# 3. Start MongoDB (Windows Services or Terminal)
mongod

# 4. Seed database with sample data
cd backend && node scripts/seed.js

# 5. Run backend (Terminal 1)
cd backend && npm start
# ✓ Server running on http://localhost:5000

# 6. Run frontend (Terminal 2)
cd frontend && npm run dev
# ✓ Frontend running on http://localhost:5173

# 7. Open http://localhost:5173 in browser
# 8. Follow TESTING.md for complete feature walkthrough
```

---

## 🏗️ Architecture

### **Three-Tier System**
```
┌──────────────────────────────────────────────────┐
│  FRONTEND TIER                                   │
│  React 18 + Vite + Redux + Tailwind CSS         │
│  - Component-based UI                           │
│  - State management with Redux Toolkit          │
│  - Responsive design (mobile-first)             │
└─────────────────┬────────────────────────────────┘
                  │ REST API (HTTP)
┌─────────────────▼────────────────────────────────┐
│  API TIER                                        │
│  Express.js Server (Port 5000)                  │
│  - Route controllers                            │
│  - Middleware stack (auth, validation, error)   │
│  - JWT authentication                           │
│  - Business logic layer                         │
└─────────────────┬────────────────────────────────┘
                  │ MongoDB Queries
┌─────────────────▼────────────────────────────────┐
│  DATABASE TIER                                   │
│  MongoDB with Mongoose ODM                      │
│  - Collections: Users, Products, Orders         │
│  - Indexes for performance                      │
│  - Schema validation                            │
└──────────────────────────────────────────────────┘
```

---

## ✨ Key Features

### **🔐 Authentication & Authorization**
- ✅ User registration with email validation
- ✅ JWT-based login (30-day token expiry)
- ✅ Google OAuth 2.0 ready (optional)
- ✅ Role-based access control (user/admin)
- ✅ Protected routes and API endpoints
- ✅ Session persistence with localStorage

### **🛍️ Product Management**
- ✅ Browse products with filtering (category, price, search)
- ✅ Pagination (12 products per page)
- ✅ Product details with reviews and ratings
- ✅ Featured products section
- ✅ Stock management with real-time updates
- ✅ Price comparison (original vs discounted)
- ✅ Product search with regex matching
- ✅ Text indexes for fast search performance

### **🛒 Shopping Cart**
- ✅ Add/remove products
- ✅ Quantity management with stock validation
- ✅ Persistent cart (localStorage)
- ✅ Real-time price calculations
- ✅ Tax calculation (10%)
- ✅ Free shipping over ₹500

### **📦 Order Management**
- ✅ Checkout with address form
- ✅ Payment method selection (COD, Razorpay ready)
- ✅ Order creation with stock validation
- ✅ Order history with status tracking
- ✅ Order details view
- ✅ Order status lifecycle (pending → confirmed → delivered)
- ✅ Automatic stock decrement on order
- ✅ Stock refund on order cancellation

### **📊 Admin Dashboard**
- ✅ Dashboard statistics (orders, revenue, users)
- ✅ Recent orders view
- ✅ Order status breakdown
- ✅ Admin-only access with role check
- ✅ Order management (view, update status)

---

## 🛠️ Technology Stack

### **Frontend**
| Technology | Version | Purpose |
|------------|---------|---------|
| React | 18.2.0 | UI library |
| Vite | 5.0.0+ | Fast dev server & build tool |
| Redux Toolkit | 2.11.2 | State management |
| React Router | 7.14.2 | Client-side routing |
| Tailwind CSS | 3.4.14 | Utility-first CSS |
| Axios | 1.6.0+ | HTTP client |
| React Toastify | 10.0.0+ | Toast notifications |
| Lucide Icons | 0.x.x | Icon library |

### **Backend**
| Technology | Version | Purpose |
|------------|---------|---------|
| Node.js | 18.10.0+ | Runtime |
| Express.js | 5.2.1 | Web framework |
| MongoDB | 9.5.0 | NoSQL database |
| Mongoose | 9.5.0 | MongoDB ODM |
| JWT | 9.0.3 | Authentication |
| bcryptjs | 2.4.3+ | Password hashing |
| Helmet | 7.x | Security headers |
| CORS | 2.8.5+ | Cross-origin requests |
| Morgan | 1.10.0+ | HTTP logging |

### **Environment**
- **Runtime**: Node.js 18.10.0+ (Docker compatible)
- **Package Manager**: npm 8.0.0+
- **Database**: MongoDB Community 5.0+
- **OS**: Windows/Mac/Linux
- **IDE**: VS Code recommended

---

## 📁 Project Structure

### **Backend**
```
backend/
├── config/
│   └── db.js                      # MongoDB connection
├── controllers/
│   ├── authController.js          # Authentication logic
│   ├── productController.js       # Product CRUD & search
│   └── orderController.js         # Order management
├── middleware/
│   ├── authMiddleware.js          # JWT verification
│   └── errorMiddleware.js         # Global error handler
├── models/
│   ├── User.js                    # User schema
│   ├── Product.js                 # Product schema with indexes
│   └── Order.js                   # Order schema
├── routes/
│   ├── authRoutes.js              # Auth endpoints
│   ├── productRoutes.js           # Product endpoints
│   └── orderRoutes.js             # Order endpoints
├── scripts/
│   └── seed.js                    # Database seeding
├── server.js                      # Express app config
├── .env                           # Environment variables
└── package.json                   # Dependencies
```

### **Frontend**
```
frontend/
├── src/
│   ├── components/
│   │   ├── Header.jsx             # Navigation bar
│   │   └── Footer.jsx             # Footer
│   ├── pages/
│   │   ├── Home.jsx               # Landing page
│   │   ├── Login.jsx              # Login form
│   │   ├── Register.jsx           # Registration form
│   │   ├── ProductList.jsx        # Products with filters
│   │   ├── ProductDetail.jsx      # Single product view
│   │   ├── Cart.jsx               # Shopping cart
│   │   ├── Checkout.jsx           # Order placement
│   │   ├── OrderHistory.jsx       # User orders
│   │   ├── OrderDetail.jsx        # Order details
│   │   ├── Profile.jsx            # User profile
│   │   ├── AdminDashboard.jsx     # Admin panel
│   │   └── NotFound.jsx           # 404 page
│   ├── slices/
│   │   ├── authSlice.js           # Auth state
│   │   ├── productSlice.js        # Products state
│   │   ├── cartSlice.js           # Cart state
│   │   └── orderSlice.js          # Orders state
│   ├── App.jsx                    # Main app component
│   ├── main.jsx                   # Entry point
│   ├── store.js                   # Redux store
│   └── index.css                  # Global styles
├── .env                           # Environment config
├── vite.config.js                 # Vite config
├── tailwind.config.js             # Tailwind config
└── package.json                   # Dependencies
```

---

## 🔄 Data Flow Example: Creating an Order

```
1. USER INTERACTION (Frontend)
   └─→ Click "Place Order" on Checkout page

2. FORM VALIDATION (Frontend)
   └─→ Validate address fields & cart not empty

3. REDUX STATE (Frontend)
   └─→ dispatch(createOrder(orderData))
   └─→ orderSlice.js → async thunk
   └─→ Axios makes POST /api/orders with JWT token

4. BACKEND PROCESSING (Express)
   └─→ POST /api/orders reaches orderController.createOrder()
   └─→ authMiddleware verifies JWT token
   └─→ Validate orderItems not empty
   └─→ Query DB: Product.findById() for each item
   └─→ Check: product.stock >= quantity
   └─→ Calculate: totalPrice = itemsPrice + tax + shipping
   └─→ Decrement: product.stock -= quantity for each item
   └─→ Create: new Order document in MongoDB
   └─→ Pre-save hook: Calculate totalPrice

5. RESPONSE (Backend → Frontend)
   └─→ Return: { success: true, data: newOrder }
   └─→ Status: 201 (Created)

6. STATE UPDATE (Frontend)
   └─→ Redux receives order data
   └─→ order state updated
   └─→ Component renders OrderDetail
   └─→ Cart cleared from localStorage
   └─→ Toast notification: "Order placed successfully!"

7. USER SEES (Frontend)
   └─→ Redirected to /orders/{orderId}
   └─→ Order details displayed
   └─→ Can track order status
   └─→ Can view payment details
```

---

## 🔐 Security Features

### **Authentication**
- JWT tokens with 30-day expiry
- Passwords hashed with bcryptjs (10 salt rounds)
- httpOnly cookies for token storage
- Token refresh mechanism built-in

### **Authorization**
- Role-based access control (RBAC)
- Protected routes (frontend) with role checks
- Protected API endpoints with middleware
- User can only see their own orders
- Admin can see all orders & stats

### **API Security**
- CORS enabled for specific frontend URL
- Helmet.js for security headers
- Rate limiting (100 req per 15min per IP)
- No sensitive data in error messages
- Input validation with Mongoose schemas
- SQL injection protection (MongoDB parameterized)

### **Data Protection**
- Passwords never exposed in API responses
- Tokens validated on every protected route
- Database queries use indexes for performance
- Stock management prevents overselling
- Order history isolated by user

---

## 📊 Database Schema

### **User Collection**
```javascript
{
  _id: ObjectId,
  name: String,
  email: String (unique),
  password: String (hashed),
  phone: String,
  role: String (enum: ['user', 'admin']),
  googleId: String (optional),
  cart: [{ product, quantity }],
  wishlist: [productId],
  address: {
    street: String,
    city: String,
    state: String,
    zipCode: String,
    country: String
  },
  createdAt: Date,
  updatedAt: Date
}
```

### **Product Collection**
```javascript
{
  _id: ObjectId,
  name: String (indexed for search),
  description: String,
  price: Number,
  originalPrice: Number,
  category: String (enum, indexed),
  stock: Number,
  unit: String,
  images: [{ url, alt }],
  seller: ObjectId (User ref),
  reviews: [{
    user: ObjectId,
    rating: Number (1-5),
    comment: String
  }],
  averageRating: Number,
  tags: [String],
  isFeatured: Boolean,
  createdAt: Date,
  updatedAt: Date
}
```

### **Order Collection**
```javascript
{
  _id: ObjectId,
  user: ObjectId (User ref),
  orderItems: [{
    product: ObjectId,
    name: String,
    image: String,
    price: Number,
    quantity: Number,
    unit: String
  }],
  shippingAddress: { street, city, state, zipCode, country },
  paymentMethod: String (enum: ['cod', 'razorpay']),
  paymentResult: { id, status, update_time },
  pricing: {
    itemsPrice: Number,
    taxPrice: Number,
    shippingPrice: Number,
    totalPrice: Number
  },
  isPaid: Boolean,
  paidAt: Date,
  isDelivered: Boolean,
  deliveredAt: Date,
  status: String (enum: [pending, confirmed, preparing, out-for-delivery, delivered, cancelled]),
  trackingNumber: String,
  createdAt: Date,
  updatedAt: Date
}
```

---

## 🚀 API Endpoints

### **Authentication**
```
POST   /api/auth/register       - Create new account
POST   /api/auth/login          - User login (returns JWT)
POST   /api/auth/logout         - User logout
GET    /api/auth/profile        - Get current user
PUT    /api/auth/profile        - Update user profile
```

### **Products**
```
GET    /api/products            - List all products (with filters)
GET    /api/products/featured   - Get featured products
GET    /api/products/:id        - Get single product
GET    /api/products/category/:category - Products by category
POST   /api/products            - Create product (admin)
PUT    /api/products/:id        - Update product (admin)
DELETE /api/products/:id        - Delete product (admin)
POST   /api/products/:id/reviews - Add product review
```

### **Orders**
```
POST   /api/orders              - Create order
GET    /api/orders              - Get user's orders
GET    /api/orders/:id          - Get order details
PUT    /api/orders/:id/pay      - Mark order as paid
PUT    /api/orders/:id          - Update order status (admin)
GET    /api/orders/admin/stats  - Dashboard statistics (admin)
GET    /api/orders/admin/all    - All orders (admin)
```

### **Query Parameters**
```
GET /api/products?category=fruits&search=apple&page=1&limit=12&sort=-price
- category: Filter by category
- search: Text search in name/description
- page: Pagination page number
- limit: Items per page
- sort: Sort field (prefix - for descending)
```

---

## 📋 Sample Data

### **Test Accounts** (Created by seed.js)
```
Admin User:
- Email: admin@basketshop.com
- Password: Admin@123
- Role: admin (can access /admin/*)

Regular User:
- Email: john@example.com
- Password: User@123
- Role: user (normal customer)
```

### **Sample Products** (15 total)
- 🍎 **Fruits**: Apples, Bananas, Mangoes
- 🥕 **Vegetables**: Tomatoes, Carrots, Onions
- 🥛 **Dairy**: Milk, Yogurt, Cheese
- 🍞 **Bakery**: Bread, Croissants
- 🧃 **Beverages**: Orange Juice
- 🍟 **Snacks**: Potato Chips
- 🧴 **Household**: Dish Soap
- 🪥 **Personal Care**: Toothpaste

---

## 🧪 Testing the Application

### **Complete Testing Guide**
See [TESTING.md](./TESTING.md) for:
- Step-by-step testing procedures
- Feature-by-feature walkthroughs
- Architecture diagrams
- API request examples
- Troubleshooting guide
- Common issues & solutions

### **Quick Test Flow**
```
1. Register as new user
2. Browse products (filter by category, search)
3. View product details & add reviews
4. Add products to cart (test quantity changes)
5. Proceed to checkout (fill address)
6. Place order (COD payment)
7. View order history
8. Check order details
9. Login as admin
10. View admin dashboard statistics
```

---

## 🎯 Performance Optimizations

### **Frontend**
- ✅ Code splitting with Vite
- ✅ Lazy loading routes
- ✅ Image optimization ready
- ✅ Redux memoization
- ✅ Component re-render optimization
- ✅ CSS compression with Tailwind

### **Backend**
- ✅ Database indexes on category, price, search
- ✅ Pagination (limit 12 products)
- ✅ HTTP compression middleware
- ✅ Morgan HTTP logging
- ✅ Async/await for non-blocking I/O
- ✅ Connection pooling with Mongoose

### **Database**
- ✅ Text index on products (name, description, tags)
- ✅ Indexed queries on category and price
- ✅ User reference population only when needed
- ✅ Pagination to avoid large queries

---

## 🐳 Docker Support (Optional)

### **Dockerfile** (Can be added)
```dockerfile
FROM node:18-alpine
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
EXPOSE 5000
CMD ["npm", "start"]
```

### **Docker Compose** (Can be added)
```yaml
version: '3.8'
services:
  backend:
    build: ./backend
    ports:
      - "5000:5000"
    environment:
      - MONGO_URI=mongodb://mongo:27017/basketshop
    depends_on:
      - mongo
  
  mongo:
    image: mongo:6
    ports:
      - "27017:27017"
    volumes:
      - mongo_data:/data/db

volumes:
  mongo_data:
```

---

## 🔄 Deployment Checklist

Before deploying to production:
- [ ] Change NODE_ENV to "production"
- [ ] Set strong JWT_SECRET (use crypto.randomBytes)
- [ ] Use MongoDB Atlas (cloud MongoDB)
- [ ] Enable HTTPS/SSL certificates
- [ ] Set FRONTEND_URL to actual domain
- [ ] Remove console.logs from code
- [ ] Set rate limiting appropriately
- [ ] Enable database backups
- [ ] Set up error logging (Sentry)
- [ ] Configure CDN for static assets
- [ ] Set up CI/CD pipeline (GitHub Actions)

---

## 📈 Future Enhancements

### **Phase 2: Payment Integration**
- [ ] Razorpay payment gateway
- [ ] Stripe integration
- [ ] UPI support
- [ ] Wallet functionality

### **Phase 3: Real-time Features**
- [ ] Socket.io for order updates
- [ ] Push notifications
- [ ] Live chat support
- [ ] Real-time inventory sync

### **Phase 4: Advanced Features**
- [ ] Wishlist functionality
- [ ] Product recommendations (ML)
- [ ] Order tracking with GPS
- [ ] Referral program
- [ ] Subscription model

### **Phase 5: Admin Features**
- [ ] Product management CRUD UI
- [ ] User management
- [ ] Coupon/discount codes
- [ ] Analytics dashboard
- [ ] Reports generation

### **Phase 6: Mobile**
- [ ] React Native mobile app
- [ ] Progressive Web App (PWA)
- [ ] App store deployment

---

## 📚 Learning Resources

For understanding the codebase:

### **Concepts**
- [Express.js Docs](https://expressjs.com)
- [MongoDB Manual](https://docs.mongodb.com/manual)
- [React Documentation](https://react.dev)
- [Redux Toolkit](https://redux-toolkit.js.org)
- [JWT Authentication](https://jwt.io)

### **Tutorials**
- MERN Stack development
- REST API design patterns
- Redux async thunks
- Tailwind CSS utility-first design
- Mongoose schema validation

### **Best Practices**
- Clean code principles
- DRY (Don't Repeat Yourself)
- SOLID principles
- Error handling patterns
- Security best practices

---

## 🤝 Contributing

This is a portfolio project. To extend it:

1. Fork the repository
2. Create feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit changes (`git commit -m 'Add AmazingFeature'`)
4. Push to branch (`git push origin feature/AmazingFeature`)
5. Open Pull Request

### **Code Style**
- Use ES6+ features
- Arrow functions for callbacks
- Const/let instead of var
- Template literals for strings
- Consistent 2-space indentation

---

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

---

## 👨‍💻 Author

**Your Name**
- Portfolio: [your-portfolio.com](https://your-portfolio.com)
- GitHub: [@yourusername](https://github.com/yourusername)
- LinkedIn: [your-profile](https://linkedin.com/in/your-profile)

---

## 🙏 Acknowledgments

- Inspired by Zepto and Blinkit
- Built as a portfolio project to demonstrate:
  - Full-stack development skills
  - Production-level code quality
  - Modern web technologies
  - Best practices in architecture
  - Professional documentation

---

## ❓ FAQ

### **Q: Why MongoDB instead of PostgreSQL?**
A: MongoDB's document model is perfect for flexible product data (varying attributes). Also demonstrates NoSQL expertise.

### **Q: Is this production-ready?**
A: Yes! It has authentication, authorization, error handling, validation, and security middleware. Only missing payment gateway for real transactions.

### **Q: Can I deploy this?**
A: Yes! Follow deployment checklist. Frontend → Vercel/Netlify, Backend → Railway/Render, DB → MongoDB Atlas.

### **Q: How do I add new features?**
A: Follow the pattern: Create backend route → controller → model. Then frontend page → Redux slice → component.

### **Q: Is it mobile responsive?**
A: Yes! Built with Tailwind CSS mobile-first approach. Works on all device sizes.

---

## 📞 Support

For questions or issues:
1. Check [TESTING.md](./TESTING.md) for troubleshooting
2. Review console errors (Dev Tools F12)
3. Check MongoDB connection (mongod running?)
4. Verify .env files are set correctly
5. Run `npm install` if packages missing

---

**Built with ❤️ as a portfolio project**

⭐ If you found this helpful, please star the repository!

