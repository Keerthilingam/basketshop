# 🔧 Complete Setup Guide: Environment Variables & API Connections

## 📍 What You Need to Know

Your project has 3 layers:
```
Frontend (React)     ← Browser running on port 5173
    ↓
Backend API (Express) ← Server running on port 5000
    ↓
Database (MongoDB)   ← Data storage on port 27017
```

Each needs configuration via `.env` file.

---

## 🗄️ PART 1: MongoDB Setup

### What is MongoDB?
- **Database:** Stores all your data (users, products, orders)
- **Compass:** Visual tool to see/manage the database
- **Connection:** Backend talks to MongoDB

### Step 1: Download MongoDB Compass (Visual Tool)
**Purpose:** See your database visually

1. Go to: https://www.mongodb.com/products/tools/compass
2. Click "Download Compass"
3. Install on your computer
4. Open MongoDB Compass

### Step 2: Connect MongoDB Compass to Local Database

**If MongoDB is running locally (on your computer):**

1. Open MongoDB Compass
2. Click "Connect"
3. Use default: `mongodb://localhost:27017`
4. Click "Connect"

**You should see:**
- Left side: `basketshop` database
- Inside: `users`, `products`, `orders` collections

### Step 3: Verify Your Backend .env

```env
# In: backend/.env
MONGO_URI=mongodb://localhost:27017/basketshop
NODE_ENV=development
PORT=5000
```

**What each means:**
- `MONGO_URI`: Where MongoDB is located
- `mongodb://localhost:27017` = Local MongoDB on this computer
- `basketshop` = Database name for your project

### Step 4: Start MongoDB

**Windows:**

**Option A: MongoDB Running as a Service**
- Usually runs automatically after installation
- Check: Open MongoDB Compass → Should connect

**Option B: Start Manually**
```powershell
# If you installed MongoDB manually:
mongod
# Should show: "waiting for connections on port 27017"
```

### Step 5: Test MongoDB Connection

In backend folder, run:
```powershell
cd backend
node scripts/seed.js
# Should show: "Database connected successfully"
# Should show: "Seed data inserted"
```

✅ **MongoDB is now connected!**

---

## 🌐 PART 2: Frontend API Configuration

### What is VITE_API_URL?
- **Purpose:** Tells your React app where the backend is
- **Location:** `frontend/.env`
- **Value:** The backend server address

### For Local Development

**Frontend .env:**
```env
VITE_API_URL=http://localhost:5000/api
```

**What this means:**
- `http://localhost:5000` = Backend server address
- `/api` = API path (all API endpoints start with `/api`)
- Full example: `http://localhost:5000/api/products`

### How It Works

When you click a button in React:
```
1. React sends request to: VITE_API_URL/products
   → Full URL: http://localhost:5000/api/products

2. Express backend receives it:
   → Checks database

3. MongoDB returns data

4. Express sends back to React

5. React displays on screen
```

### Verify It's Working

1. Start backend:
```powershell
cd backend
npm start
```

2. Start frontend:
```powershell
cd frontend
npm run dev
```

3. Open browser: `http://localhost:5173`
4. Check browser console (F12) for errors
5. Try: Register or login
6. Should work without errors ✅

---

## 🔐 PART 3: Optional API Keys (Setup Later)

These are for extra features. **NOT required for basic app.**

### Understanding Each Key

| Service | Purpose | When Needed |
|---------|---------|-------------|
| Google OAuth | Login with Google | Social login feature |
| Razorpay | Payment processing | Accept payments (India) |
| Stripe | Payment processing | Accept payments (Global) |
| Twilio | Send SMS | SMS notifications |
| SendGrid | Send Email | Email notifications |

### Your Current Setup

In `backend/.env`, these are set to:
```env
GOOGLE_CLIENT_ID=your_google_client_id
GOOGLE_CLIENT_SECRET=your_google_client_secret
RAZORPAY_KEY_ID=your_razorpay_key_id
RAZORPAY_KEY_SECRET=your_razorpay_key_secret
STRIPE_SECRET_KEY=your_stripe_secret_key
TWILIO_ACCOUNT_SID=your_twilio_account_sid
TWILIO_AUTH_TOKEN=your_twilio_auth_token
TWILIO_PHONE_NUMBER=your_twilio_phone_number
SENDGRID_API_KEY=your_sendgrid_api_key
```

**Status:** These are PLACEHOLDERS. App works fine without them.

---

## 📱 OPTIONAL: How to Get Each API Key

### 1️⃣ Google OAuth (Google Login)

**Purpose:** Let users login with Google account

**Steps:**
1. Go to: https://console.cloud.google.com/
2. Create new project
3. Enable "Google+ API"
4. Create "OAuth 2.0 Client ID"
5. Copy `Client ID` and `Client Secret`
6. Add to `backend/.env`:
   ```env
   GOOGLE_CLIENT_ID=your_copied_id
   GOOGLE_CLIENT_SECRET=your_copied_secret
   ```

**Tutorial:** https://developers.google.com/identity/protocols/oauth2

---

### 2️⃣ Razorpay (Payments in India)

**Purpose:** Accept credit card/UPI payments from customers

**Steps:**
1. Go to: https://razorpay.com/
2. Click "Sign Up"
3. Create account (Indian company)
4. Go to Dashboard → Settings → API Keys
5. Copy `Key ID` and `Key Secret`
6. Add to `backend/.env`:
   ```env
   RAZORPAY_KEY_ID=your_key_id
   RAZORPAY_KEY_SECRET=your_key_secret
   ```

**Test Mode:** Use provided test keys first (don't charge real money)

---

### 3️⃣ Stripe (Payments Global)

**Purpose:** Accept payments worldwide (credit cards)

**Steps:**
1. Go to: https://stripe.com/
2. Click "Sign Up"
3. Create account
4. Dashboard → Developers → API Keys
5. Copy "Secret Key" (starts with `sk_`)
6. Add to `backend/.env`:
   ```env
   STRIPE_SECRET_KEY=sk_your_secret_key
   ```

**Test Mode:** Stripe has test keys that don't charge real money

---

### 4️⃣ Twilio (Send SMS)

**Purpose:** Send SMS notifications to customers

**Steps:**
1. Go to: https://www.twilio.com/
2. Click "Sign Up"
3. Verify phone number
4. Dashboard → Get credentials
5. Copy:
   - `Account SID`
   - `Auth Token`
   - `Phone Number` (assigned by Twilio)
6. Add to `backend/.env`:
   ```env
   TWILIO_ACCOUNT_SID=your_account_sid
   TWILIO_AUTH_TOKEN=your_auth_token
   TWILIO_PHONE_NUMBER=+1234567890
   ```

**Test Mode:** Free $15 credit to test

---

### 5️⃣ SendGrid (Send Email)

**Purpose:** Send email confirmations to customers

**Steps:**
1. Go to: https://sendgrid.com/
2. Click "Sign Up" (free tier available)
3. Settings → API Keys → Create API Key
4. Copy the key
5. Add to `backend/.env`:
   ```env
   SENDGRID_API_KEY=SG.your_api_key_here
   ```

**Free Tier:** 100 emails/day free

---

## ⚡ Quick Start: What You MUST Do

### ✅ Required (App Won't Work Without These)

**1. Start MongoDB**
```powershell
mongod
```

**2. Check backend/.env has:**
```env
PORT=5000
NODE_ENV=development
MONGO_URI=mongodb://localhost:27017/basketshop
FRONTEND_URL=http://localhost:5173
```

**3. Check frontend/.env has:**
```env
VITE_API_URL=http://localhost:5000/api
```

**4. Start Backend**
```powershell
cd backend
npm start
```

**5. Start Frontend**
```powershell
cd frontend
npm run dev
```

**6. Open Browser**
```
http://localhost:5173
```

### ❌ NOT Required (App Works Fine Without These)

- Google OAuth
- Razorpay
- Stripe
- Twilio
- SendGrid

These are for **future features**. Skip them for now.

---

## 🧪 How to Test Everything is Connected

### Test 1: MongoDB Connected?

**Command:**
```powershell
cd backend
node scripts/seed.js
```

**Expected Output:**
```
✓ Database connected successfully
✓ Seed data inserted
```

### Test 2: Backend Running?

**Command:**
```powershell
# In backend folder
npm start
```

**Expected Output:**
```
✓ Server running on port 5000
✓ Connected to MongoDB
```

### Test 3: Frontend Can Talk to Backend?

**Steps:**
1. Open browser: `http://localhost:5173`
2. Go to Products page
3. Should show 15 products (from seed data)

**If you see products:** Everything connected! ✅

### Test 4: Login Works?

**Steps:**
1. Click "Login"
2. Email: `john@example.com`
3. Password: `User@123`
4. Should login successfully ✅

---

## 🔍 Understanding Your .env File

### Backend .env Breakdown

```env
# Server Configuration
PORT=5000                              # Port where backend runs
NODE_ENV=development                   # Development or Production

# Database
MONGO_URI=mongodb://localhost:27017/basketshop   # MongoDB address

# Security
JWT_SECRET=c50056b6d590d43edcd3f9ff44b2d553...  # Secret for tokens

# Frontend Connection
FRONTEND_URL=http://localhost:5173     # Frontend address (for CORS)

# Optional Services (NOT needed yet)
GOOGLE_CLIENT_ID=your_google_client_id
GOOGLE_CLIENT_SECRET=your_google_client_secret
RAZORPAY_KEY_ID=your_razorpay_key_id
RAZORPAY_KEY_SECRET=your_razorpay_key_secret
STRIPE_SECRET_KEY=your_stripe_secret_key
TWILIO_ACCOUNT_SID=your_twilio_account_sid
TWILIO_AUTH_TOKEN=your_twilio_auth_token
TWILIO_PHONE_NUMBER=your_twilio_phone_number
SENDGRID_API_KEY=your_sendgrid_api_key
```

### Frontend .env Breakdown

```env
VITE_API_URL=http://localhost:5000/api
```

**Only 1 line needed!**
- `VITE_` prefix = Vite understands this
- `http://localhost:5000/api` = Where backend is

---

## 🗺️ Your Architecture

```
┌─────────────────────────────────────────────────┐
│           Browser (User)                         │
│    http://localhost:5173                         │
│  ┌────────────────────────────────────┐         │
│  │  React App (Frontend)              │         │
│  │  Shows products, cart, checkout    │         │
│  │  .env: VITE_API_URL=...            │         │
│  └────────────────────────────────────┘         │
└────────────────┬──────────────────────────────────┘
                 │ API Calls
                 │ VITE_API_URL/products
                 ↓
┌─────────────────────────────────────────────────┐
│        Server (Backend)                          │
│     http://localhost:5000                        │
│  ┌────────────────────────────────────┐         │
│  │  Express.js App                    │         │
│  │  Handles API requests              │         │
│  │  .env: PORT=5000                   │         │
│  │  .env: MONGO_URI=...               │         │
│  │  .env: FRONTEND_URL=... (CORS)     │         │
│  └────────────────────────────────────┘         │
└────────────────┬──────────────────────────────────┘
                 │ Database Query
                 │ MONGO_URI
                 ↓
┌─────────────────────────────────────────────────┐
│    Database (MongoDB)                            │
│     mongodb://localhost:27017                    │
│  ┌────────────────────────────────────┐         │
│  │  Collections:                      │         │
│  │  - users                           │         │
│  │  - products                        │         │
│  │  - orders                          │         │
│  │                                    │         │
│  │  View in: MongoDB Compass          │         │
│  └────────────────────────────────────┘         │
└─────────────────────────────────────────────────┘
```

---

## ❓ Common Questions

### Q: What if MongoDB is not installed?

**A:** 
1. Download: https://www.mongodb.com/try/download/community
2. Install on your computer
3. Run `mongod` command
4. Should see "waiting for connections on port 27017"

### Q: How do I know if ports are correct?

**A:** Check these are correct:
- Frontend: `http://localhost:5173` (Vite default)
- Backend: `http://localhost:5000` (in .env)
- MongoDB: `localhost:27017` (MongoDB default)

### Q: Why do I need FRONTEND_URL in backend?

**A:** CORS (Cross-Origin Resource Sharing)
- Browser only allows requests from trusted origins
- Backend says: "I trust requests from `http://localhost:5173`"
- Without it: Browser blocks requests (CORS error)

### Q: Can I skip the optional API keys?

**A:** Yes! 100%
- App works fine without them
- Add them later when you need those features
- For now: just use placeholder values

### Q: What if I get "Connection Refused" error?

**A:** MongoDB is not running
```powershell
# Start MongoDB
mongod
# Should show "waiting for connections"
```

### Q: Where can I find my existing data?

**A:** MongoDB Compass
1. Open MongoDB Compass
2. Look for `basketshop` database
3. See: `users`, `products`, `orders`
4. Click any collection to see data

---

## 📋 Checklist: Before You Start

- [ ] MongoDB installed on computer
- [ ] `mongod` command runs successfully
- [ ] MongoDB Compass installed
- [ ] Can connect to MongoDB Compass
- [ ] backend/.env has correct MONGO_URI
- [ ] backend/.env has PORT=5000
- [ ] backend/.env has FRONTEND_URL=http://localhost:5173
- [ ] frontend/.env has VITE_API_URL=http://localhost:5000/api
- [ ] Seed script ran: `node scripts/seed.js`
- [ ] Backend starts: `npm start` (no errors)
- [ ] Frontend starts: `npm run dev` (no errors)
- [ ] Browser loads: `http://localhost:5173`
- [ ] Can see 15 products
- [ ] Can login with john@example.com

---

## 🚀 Next Steps

### Right Now:
1. ✅ Make sure MongoDB is running
2. ✅ Verify backend and frontend .env files
3. ✅ Start backend: `npm start`
4. ✅ Start frontend: `npm run dev`
5. ✅ Test in browser

### Later (When Ready):
1. Add Google OAuth (for Google login)
2. Add Razorpay (for payments in India)
3. Add Stripe (for global payments)
4. Add Twilio (for SMS)
5. Add SendGrid (for email)

---

## 📞 Need Help?

**Issue:** MongoDB won't connect
- Solution: Run `mongod` first

**Issue:** CORS error in browser
- Solution: Check FRONTEND_URL in backend/.env

**Issue:** "Cannot find module" error
- Solution: Run `npm install` in both backend and frontend

**Issue:** Port 5000 already in use
- Solution: Change PORT in backend/.env to 5001

---

**You're all set! Start MongoDB and run the app! 🎉**
