# 🚀 Development & Deployment Setup Guide

## ✅ Current Status

| Item | Status | Notes |
|------|--------|-------|
| Backend `.env` | ✅ Created | Located at `backend/.env` |
| Frontend `.env` | ✅ Created | Located at `frontend/.env` |
| Seed Script | ✅ Completed | 2 users + 15 products created |
| Backend Start | ❌ Error | Need to fix CORS URL |

---

## 🔴 Current Issue: CORS Error

### **Why Backend Won't Start**

Your `backend/.env` has:
```env
FRONTEND_URL=http://localhost:3000
```

But your frontend runs on:
```
http://localhost:5173 (Vite)
```

This mismatch causes CORS errors when frontend tries to call backend APIs.

---

## 🛠️ Step 1: Fix Development Setup (5 minutes)

### **Step 1.1: Update Backend .env**

Edit `backend/.env` and change:

```env
# WRONG (current):
FRONTEND_URL=http://localhost:3000

# CORRECT (for Vite):
FRONTEND_URL=http://localhost:5173
```

**How to fix:**
1. Open `backend/.env` in VS Code
2. Find the line `FRONTEND_URL=http://localhost:3000`
3. Change `3000` to `5173`
4. Save file (Ctrl+S)

### **Step 1.2: Verify Frontend .env**

Your `frontend/.env` is already correct:
```env
VITE_API_URL=http://localhost:5000/api
```
✅ No changes needed

### **Step 1.3: Restart Backend Server**

```powershell
# Terminal 1 - In backend folder
cd backend
npm start

# You should see:
# ✓ Server running on port 5000
# ✓ MongoDB connected successfully
```

### **Step 1.4: Start Frontend**

```powershell
# Terminal 2 - In frontend folder
cd frontend
npm run dev

# You should see:
# ✓ Local: http://localhost:5173
```

### **Step 1.5: Test in Browser**

Open: `http://localhost:5173`

✅ Frontend should load without CORS errors

---

## 🌍 Understanding CORS Issues

### **What is CORS?**

CORS = Cross-Origin Resource Sharing

It's a security mechanism that prevents unauthorized API calls from other websites.

### **How It Works in Your Project**

```
Browser (http://localhost:5173)
    ↓ Makes API request to
Backend (http://localhost:5000)
    ↓ Backend checks: Is origin allowed?
    ↓ Backend looks at: process.env.FRONTEND_URL
    ↓ If match → Allow request ✅
    ↓ If no match → Block request ❌ (CORS error)
```

### **Common CORS Error Locations**

```javascript
// In backend/server.js
app.use(cors({
  origin: process.env.FRONTEND_URL || 'http://localhost:3000',
  credentials: true,
}));
```

**This means:**
- Use `FRONTEND_URL` from `.env`
- If not set, default to `localhost:3000`

### **Why You Got CORS Error**

```
Frontend URL: http://localhost:5173 (Vite)
FRONTEND_URL in .env: http://localhost:3000 (mismatch!)
Backend says: "Not allowed!" ❌
```

---

## 📊 Development URLs Reference

### **For Local Development**

| Component | URL | Port |
|-----------|-----|------|
| Frontend | http://localhost:5173 | 5173 |
| Backend API | http://localhost:5000 | 5000 |
| MongoDB | localhost:27017 | 27017 |

### **Configuration Files**

**backend/.env**
```env
PORT=5000
NODE_ENV=development
MONGO_URI=mongodb://localhost:27017/basketshop
FRONTEND_URL=http://localhost:5173  # ← Matches frontend port
```

**frontend/.env**
```env
VITE_API_URL=http://localhost:5000/api  # ← Matches backend port
```

---

## 🚀 Step 2: Prepare for Deployment

### **Step 2.1: Generate Strong JWT Secret**

Your current JWT_SECRET can be improved for production.

**Generate a new strong secret:**

```powershell
# Open PowerShell and run:
[Convert]::ToBase64String([System.Text.Encoding]::UTF8.GetBytes((New-Guid).ToString() + (New-Guid).ToString() + (New-Guid).ToString()))
```

This generates a 88-character random string.

**Copy the output** and save it for later.

**Alternative (if above doesn't work):**
```powershell
# Use Node.js instead
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
```

### **Step 2.2: Set Up MongoDB Atlas (Cloud Database)**

For production, you need cloud MongoDB (not local).

**Steps:**

1. **Create MongoDB Atlas Account**
   - Go to: https://www.mongodb.com/cloud/atlas
   - Click "Sign Up"
   - Fill in details (email, password, organization)

2. **Create a Cluster**
   - Click "Create a Cluster"
   - Select Free tier (M0)
   - Choose region closest to you
   - Click "Create"
   - Wait 5-10 minutes for cluster creation

3. **Get Connection String**
   - Go to "Clusters" section
   - Click "Connect" button
   - Select "Connect your application"
   - Choose "Node.js"
   - Copy the connection string
   - Format: `mongodb+srv://username:password@cluster.mongodb.net/basketshop?retryWrites=true&w=majority`

4. **Create Database User**
   - In MongoDB Atlas, go to "Database Access"
   - Click "Add New User"
   - Username: `basketshop_admin` (or your choice)
   - Password: Generate strong password
   - Click "Create User"

5. **Whitelist IP Addresses**
   - Go to "Network Access"
   - Click "Add IP Address"
   - For development: Add your computer IP (click "Add Current IP")
   - For production: Add deployment server IP (or `0.0.0.0/0` for any IP)

---

## 🔐 Step 3: Production .env Configuration

### **Create .env.production file or update existing**

Save this as `backend/.env.production`:

```env
# Production Settings
PORT=5000
NODE_ENV=production

# Database - MongoDB Atlas (from Step 2.2)
# Replace this with your own Atlas connection string from MongoDB Atlas
MONGO_URI=mongodb+srv://<username>:<password>@<cluster-url>/basketshop?retryWrites=true&w=majority

# JWT Secret - Use generated strong secret from Step 2.1
JWT_SECRET=your_64_character_random_string_here

# Frontend URL - Your actual domain
FRONTEND_URL=https://yourdomain.com

# Optional - Payment Gateways (only if you have these)
RAZORPAY_KEY_ID=your_actual_razorpay_key
RAZORPAY_KEY_SECRET=your_actual_razorpay_secret

# Optional - Email Service (only if you set up)
SENDGRID_API_KEY=your_sendgrid_api_key
```

### **Environment Variables Explained**

| Variable | Development | Production |
|----------|-------------|-----------|
| `NODE_ENV` | `development` | `production` |
| `MONGO_URI` | `mongodb://localhost:27017/basketshop` | `mongodb+srv://user:pass@cluster.mongodb.net/db` |
| `FRONTEND_URL` | `http://localhost:5173` | `https://yourdomain.com` |
| `JWT_SECRET` | Any string | **Must be strong & random** |

---

## 🌐 Step 4: Deployment URLs Setup

### **Before Deploying - Prepare These URLs**

#### **For Frontend (Vercel/Netlify)**

1. **Deploy Frontend**
   ```
   Build command: npm run build
   Start command: npm run preview
   ```

2. **Get Frontend URL**
   - After deployment, you'll get: `https://yourapp.vercel.app`

3. **Update Backend CORS**
   - Add this to `backend/.env.production`:
   ```env
   FRONTEND_URL=https://yourapp.vercel.app
   ```

#### **For Backend (Railway/Render)**

1. **Deploy Backend**
   ```
   Start command: npm start
   ```

2. **Get Backend URL**
   - After deployment, you'll get: `https://yourapi.railway.app`

3. **Update Frontend**
   - Change `frontend/.env.production`:
   ```env
   VITE_API_URL=https://yourapi.railway.app/api
   ```

#### **For Database (MongoDB Atlas)**

1. **Connection String**
   - From MongoDB Atlas: `mongodb+srv://user:pass@cluster.mongodb.net/basketshop`

2. **Update Backend**
   - Set in `backend/.env.production`:
   ```env
   MONGO_URI=mongodb+srv://basketshop_admin:YOUR_PASSWORD@cluster0.xxxxx.mongodb.net/basketshop
   ```

---

## 📋 Complete Deployment Checklist

### **Before Pushing to GitHub**

- [ ] Remove `.env` from version control (keep `.env.example`)
- [ ] Create `.gitignore` with:
  ```
  node_modules/
  .env
  .env.local
  .env.*.local
  dist/
  build/
  ```
- [ ] Run: `git rm --cached .env` (if already added)

### **In Your Code**

- [ ] Remove all `console.log` statements
- [ ] Check error messages don't leak sensitive data
- [ ] Verify all API calls use environment variables

### **Infrastructure Setup**

- [ ] Create MongoDB Atlas account
- [ ] Get MongoDB connection string
- [ ] Generate strong JWT secret
- [ ] Choose deployment platforms

### **Domain & SSL**

- [ ] Get custom domain (or use auto-assigned)
- [ ] SSL/HTTPS enabled (automatic on Vercel/Railway)

---

## 📦 Step 5: Push to GitHub

### **Step 5.1: Initialize Git**

```powershell
cd basketshop

# Initialize git
git init

# Add all files
git add .

# Create .gitignore (if not exists)
# Add this to .gitignore:
```

**Create `.gitignore` file:**

```
# Dependencies
node_modules/
package-lock.json

# Environment variables
.env
.env.local
.env.*.local
.env.production.local

# Build outputs
dist/
build/
out/

# IDE
.vscode/
.idea/
*.swp
*.swo

# OS
.DS_Store
Thumbs.db

# Logs
*.log
npm-debug.log*
```

### **Step 5.2: Create GitHub Repository**

1. Go to https://github.com/new
2. Enter repository name: `basketshop-mern`
3. Description: `Quick Commerce Platform - MERN Stack MVP`
4. Choose **Public** (for portfolio)
5. Click "Create repository"

### **Step 5.3: Push to GitHub**

```powershell
# From project root folder

# Configure git
git config --global user.name "Your Name"
git config --global user.email "your.email@example.com"

# Add origin
git remote add origin https://github.com/YOUR_USERNAME/basketshop-mern.git

# Create initial commit
git add .
git commit -m "Initial commit: Complete MERN QuickCommerce MVP

- Full-stack Quick Commerce platform
- Authentication with JWT
- Product listing with search & filters
- Shopping cart with persistence
- Order management
- Admin dashboard
- MongoDB database with indexes
- Express.js REST API
- React.js frontend with Redux"

# Push to GitHub
git branch -M main
git push -u origin main

# Verify
# Go to: https://github.com/YOUR_USERNAME/basketshop-mern
# You should see your code!
```

---

## 🚀 Step 6: Deploy the Application

### **Option A: Deploy Frontend to Vercel**

```powershell
# Install Vercel CLI
npm install -g vercel

# Login to Vercel
vercel login

# Deploy frontend
cd frontend
vercel

# Follow prompts:
# ? Set up and deploy "~/basketshop/frontend"? [Y/n] → Y
# ? Which scope do you want to deploy to? → Your account
# ? Detected `Next.js`. Continue? → N (it's React, not Next)
# ? In which directory is your code? → . (current)
# ? Want to modify these settings? → N
```

**After deployment:**
- Get your frontend URL (e.g., `https://basketshop-frontend.vercel.app`)
- Save it for later

### **Option B: Deploy Backend to Railway**

```powershell
# Install Railway CLI
npm install -g @railway/cli

# Login to Railway
railway login

# Initialize project
cd backend
railway init

# Deploy
railway up

# Check deployment
railway logs

# Get your backend URL from Railway dashboard
```

**After deployment:**
- Get your backend URL (e.g., `https://basketshop-backend.railway.app`)
- Update your frontend `.env` with this URL

### **Option C: Use Render (Alternative)**

Similar to Railway but different steps - follow their documentation.

---

## ✅ Deployment Verification

### **Test Production URLs**

```bash
# Test Backend Health Check
curl https://yourapi.railway.app/api/health

# Should return:
# {"status":"OK","timestamp":"2026-04-30T..."}

# Test Login Endpoint
curl -X POST https://yourapi.railway.app/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"admin@basketshop.com","password":"Admin@123"}'

# Should return JWT token
```

### **Test Frontend**

1. Open: `https://yourapp.vercel.app`
2. Try to login with: `admin@basketshop.com` / `Admin@123`
3. Verify products load
4. Add to cart
5. Complete checkout

---

## 🔍 Common Deployment Issues

### **Issue 1: "Cannot connect to MongoDB"**
```
Solution:
1. Check IP whitelisting in MongoDB Atlas
2. Verify connection string is correct
3. Ensure password has no special chars (or URL encode them)
4. Check MongoDB Atlas cluster is running
```

### **Issue 2: "CORS error in production"**
```
Solution:
1. Verify FRONTEND_URL in backend .env.production
2. Ensure it matches your deployed frontend URL
3. No trailing slashes
4. Use https:// (not http://)
```

### **Issue 3: "JWT_SECRET not working"**
```
Solution:
1. Generate new strong secret
2. Use same secret in backend .env
3. Redeploy backend after changing
4. Clear browser cache/cookies
```

### **Issue 4: "Environment variables not loading"**
```
Solution:
1. Ensure .env file in backend root (not inside src/)
2. Restart server after changing .env
3. Use `dotenv` import at the top of server.js
4. Check platform-specific env var setup (Vercel/Railway)
```

---

## 📚 Platform-Specific Instructions

### **Vercel (Frontend)**

**Set Environment Variables:**
1. Go to your Vercel project
2. Settings → Environment Variables
3. Add `VITE_API_URL`: `https://yourapi.railway.app/api`
4. Redeploy

### **Railway (Backend)**

**Set Environment Variables:**
1. Go to your Railway project
2. Variables tab
3. Add all variables from `.env.production`
4. Deploy

### **MongoDB Atlas**

**After Deployment:**
1. Go to Databases
2. Browse Collections
3. Verify your data is there
4. Check cluster metrics

---

## 🎯 Final Checklist

- [ ] Local development working (http://localhost:5173)
- [ ] .env files configured
- [ ] Seed script run successfully
- [ ] GitHub repository created
- [ ] Code pushed to GitHub
- [ ] MongoDB Atlas set up
- [ ] Frontend deployed (Vercel)
- [ ] Backend deployed (Railway)
- [ ] Environment variables set on platforms
- [ ] All URLs configured correctly
- [ ] CORS working in production
- [ ] Login/logout working
- [ ] Products loading
- [ ] Orders creating successfully

---

## 📞 Quick Reference

**Local URLs:**
```
Frontend: http://localhost:5173
Backend: http://localhost:5000
API: http://localhost:5000/api
MongoDB: mongodb://localhost:27017/basketshop
```

**Test Accounts:**
```
Admin:
  Email: admin@basketshop.com
  Password: Admin@123

User:
  Email: john@example.com
  Password: User@123
```

**API Health Check:**
```
GET http://localhost:5000/api/health
```

---

**Next Steps:**
1. Fix FRONTEND_URL to :5173
2. Test locally
3. Follow deployment steps
4. Push to GitHub
5. Deploy to Vercel + Railway

Good luck! 🚀
