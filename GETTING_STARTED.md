# Getting Started - Quick Setup (5 minutes)

## ⚡ TL;DR - Get Running in 5 Minutes

### **Prerequisites**
- Node.js 18+ installed
- MongoDB Community installed and running
- VS Code or any terminal

### **Step 1: Install Dependencies** (2 minutes)
```powershell
# Open TWO terminals in the project root

# Terminal 1
cd backend
npm install

# Terminal 2  
cd frontend
npm install
```

### **Step 2: Start MongoDB** (1 minute)
```powershell
# Method 1 (Recommended): Windows Services
# Win + R → type 'services.msc' → Find 'MongoDB Server' → Start it

# Method 2: Command line
mongod
# Keep this window open!
```

### **Step 3: Seed Sample Data** (30 seconds)
```powershell
# In backend folder
node scripts/seed.js

# Output:
# ✓ Connected to MongoDB
# ✓ Created 2 users
# ✓ Created 15 products
```

### **Step 4: Start Backend** (30 seconds)
```powershell
# Terminal 1 (in backend folder)
npm start

# Should show:
# ✓ Server running on port 5000
# ✓ MongoDB connected successfully
```

### **Step 5: Start Frontend** (30 seconds)
```powershell
# Terminal 2 (in frontend folder)
npm run dev

# Should show:
# ✓ Local: http://localhost:5173
```

### **Step 6: Open in Browser**
```
Go to: http://localhost:5173
```

---

## 🧪 Quick Test

### **Login with Test Account**
```
Email: john@example.com
Password: User@123
```

### **What to Try**
1. ✅ Search for "milk" in products
2. ✅ Filter by "Dairy" category  
3. ✅ Click a product to see details
4. ✅ Add to cart, adjust quantity
5. ✅ Go to checkout
6. ✅ Place order (COD)
7. ✅ View order in history

### **Admin Features**
```
Email: admin@basketshop.com
Password: Admin@123

Then click "Admin" in user menu to see:
- Dashboard stats
- Recent orders
- Order breakdown by status
```

---

## 📁 Project Structure

```
basketshop/
├── backend/           ← Express API Server (port 5000)
│   ├── controllers/   ← Business logic
│   ├── models/        ← MongoDB schemas
│   ├── routes/        ← API endpoints
│   ├── scripts/seed.js ← Create sample data
│   └── server.js      ← Start point
│
├── frontend/          ← React App (port 5173)
│   ├── src/
│   │   ├── pages/     ← Page components
│   │   ├── components/← Reusable components
│   │   ├── slices/    ← Redux state
│   │   └── App.jsx    ← Main app
│   └── vite.config.js
│
├── README.md          ← Full documentation
└── TESTING.md         ← Complete testing guide
```

---

## 🔑 Test Accounts (Pre-Seeded)

```
ADMIN USER:
Email: admin@basketshop.com
Password: Admin@123
→ Can access /admin/* dashboard

REGULAR USER:
Email: john@example.com
Password: User@123
→ Normal customer

OR CREATE NEW:
Go to /register and sign up with:
- Name: Your Name
- Email: newemail@test.com
- Phone: 9876543210
- Password: Test@123
```

---

## 📊 Sample Data Includes

### **Products** (15 total, in 8 categories)
- 🍎 Fruits: Apples, Bananas, Mangoes
- 🥕 Vegetables: Tomatoes, Carrots, Onions
- 🥛 Dairy: Milk, Yogurt, Cheese
- 🍞 Bakery: Bread, Croissants
- 🧃 Beverages: Orange Juice
- 🍟 Snacks: Potato Chips
- 🧴 Household: Dish Soap
- 🪥 Personal Care: Toothpaste

All products have:
- ✅ Stock quantity (50-150 units)
- ✅ Pricing with discounts
- ✅ Images ready for implementation
- ✅ Ratings and reviews

---

## 🚨 Troubleshooting

### **❌ "MongoDB connection failed"**
```
✓ Check: Services.msc → MongoDB Server running?
✓ Try: mongod in new terminal
✓ URL should be: mongodb://localhost:27017
```

### **❌ "Cannot find module"**
```
✓ Run: npm install (in that folder)
✓ Delete node_modules
✓ Run: npm install again
```

### **❌ "Port already in use"**
```
Backend uses: 5000
Frontend uses: 5173

Kill process:
# Backend
netstat -ano | findstr :5000
taskkill /PID <PID> /F

# Frontend
netstat -ano | findstr :5173
taskkill /PID <PID> /F
```

### **❌ "CORS error" in browser console**
```
✓ Check Backend CORS config
✓ Frontend URL should be http://localhost:5173
✓ Restart backend after any .env changes
```

---

## 📚 For Detailed Info

See **[README.md](./README.md)** for:
- Full architecture explanation
- Technology stack details
- API endpoint documentation
- Security features
- Deployment guide

See **[TESTING.md](./TESTING.md)** for:
- Complete feature testing walkthrough
- Data flow explanations
- API request examples
- Common issues & solutions

---

## 🎯 Next Steps

### **Learn the Code**
1. Start with [backend/server.js](./backend/server.js) - understand Express setup
2. Check [frontend/src/App.jsx](./frontend/src/App.jsx) - understand routing
3. Review [frontend/src/slices/authSlice.js](./frontend/src/slices/authSlice.js) - see Redux pattern
4. Read [backend/controllers/productController.js](./backend/controllers/productController.js) - see business logic

### **Add Features**
Follow this pattern:
1. **Backend**: Create route → Controller → Model
2. **Frontend**: Create page → Redux slice → Component

### **Deploy**
When ready for production:
- Frontend: Push to Vercel/Netlify
- Backend: Push to Railway/Render
- Database: Use MongoDB Atlas (cloud)

---

## 🆘 Need Help?

1. **Check logs** in terminal for error messages
2. **Browser console** (F12) for frontend errors
3. **MongoDB Compass** to inspect database
4. **VS Code Debugger** to step through code
5. **GitHub Issues** to ask questions

---

## ✨ Features Working Out of the Box

```
✅ User Authentication (Register, Login, Logout)
✅ Product Listing (Search, Filter, Pagination)
✅ Shopping Cart (Add, Remove, Quantity)
✅ Checkout & Orders
✅ Order History
✅ Admin Dashboard
✅ Stock Management
✅ Review System
✅ JWT Authentication
✅ Role-Based Access
```

---

## 🚀 Production Checklist

Before deploying:
- [ ] MongoDB Atlas account created
- [ ] Environment variables set in hosting platform
- [ ] HTTPS enabled
- [ ] Backend and frontend URLs configured
- [ ] Email notifications set up (optional)
- [ ] Payment gateway keys added (optional)

---

**That's it! You're ready to go! 🎉**

Open http://localhost:5173 and start exploring!

Questions? Check README.md or TESTING.md for detailed info.
