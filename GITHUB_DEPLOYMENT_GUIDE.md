# 🚀 Complete GitHub & Deployment Guide

## 📋 Table of Contents
1. [Before Pushing to GitHub](#before-pushing-to-github)
2. [Setting Up Git Locally](#setting-up-git-locally)
3. [Creating GitHub Repository](#creating-github-repository)
4. [Pushing Your Code](#pushing-your-code)
5. [Deployment Strategy](#deployment-strategy)
6. [Production Deployment](#production-deployment)
7. [Post-Deployment](#post-deployment)

---

## ✅ Before Pushing to GitHub

### **Step 1: Verify .gitignore is Set Up**

Your `.gitignore` file should exist and contain:
```
node_modules/
.env
.env.local
.env.production.local
dist/
build/
```

Check if it exists:
```powershell
# From project root
type .gitignore
```

If it exists and looks good, continue. If not, we already created it for you ✅

### **Step 2: Never Commit .env Files**

**CRITICAL:** Never push `.env` files with real secrets!

Verify your `.env` is protected:
```powershell
# This should show .env is in .gitignore
git check-ignore .env
# Output: .env  (means it's ignored ✅)
```

### **Step 3: Create .env.example Files**

These are templates WITHOUT secrets - safe to commit:

**backend/.env.example** ✅ Already created
```env
PORT=5000
NODE_ENV=development
MONGO_URI=mongodb://localhost:27017/basketshop
JWT_SECRET=your_64_character_random_string_here
FRONTEND_URL=http://localhost:5173
```

**frontend/.env.example** ✅ Already created
```env
VITE_API_URL=http://localhost:5000/api
```

---

## 🔧 Setting Up Git Locally

### **Step 1: Configure Git (First Time Only)**

```powershell
# Check if git is installed
git --version

# Configure your name and email (used for commits)
git config --global user.name "Your Name"
git config --global user.email "your.email@example.com"

# Verify
git config --global user.name
git config --global user.email
```

### **Step 2: Initialize Repository**

```powershell
# From project root (basketshop folder)
cd basketshop

# Initialize git
git init

# Check status
git status

# You should see:
# Untracked files:
#   (use "git add <file>..." to include in what will be committed)
#   README.md
#   backend/
#   frontend/
#   ...
```

### **Step 3: Add All Files**

```powershell
# Stage all files (except those in .gitignore)
git add .

# Verify what will be committed
git status

# Should show many files but NOT:
# - node_modules/
# - .env (or any .env files)
```

### **Step 4: Create Initial Commit**

```powershell
# Commit with meaningful message
git commit -m "Initial commit: Complete MERN QuickCommerce MVP

- Full-stack Quick Commerce platform
- User authentication with JWT
- Product listing with search and filters
- Shopping cart with localStorage persistence
- Order management system
- Admin dashboard with statistics
- MongoDB database with indexes
- Express.js REST API
- React.js frontend with Redux
- Tailwind CSS responsive design
- Production-ready code with error handling"

# Verify commit
git log
```

---

## 🐙 Creating GitHub Repository

### **Step 1: Go to GitHub**

1. Open: https://github.com/new
2. Sign in to your GitHub account (or create one)

### **Step 2: Create Repository**

Fill in the form:

| Field | Value |
|-------|-------|
| Repository name | `basketshop-mern` |
| Description | `Quick Commerce Platform - MERN Stack MVP` |
| Public/Private | **Public** (for portfolio) |
| Add .gitignore | Skip (we have it) |
| Add LICENSE | MIT (optional) |
| Add README | Skip (we have it) |

**Don't check:**
- Initialize with README
- Add .gitignore
- Add license

Click **"Create repository"**

### **Step 3: Get Repository URL**

After creating, you'll see:

```
https://github.com/YOUR_USERNAME/basketshop-mern.git
```

Copy this URL (we'll use it next)

---

## 📤 Pushing Your Code

### **Step 1: Add Remote Origin**

```powershell
# From project root
git remote add origin https://github.com/YOUR_USERNAME/basketshop-mern.git

# Verify
git remote -v
# Should show:
# origin  https://github.com/YOUR_USERNAME/basketshop-mern.git (fetch)
# origin  https://github.com/YOUR_USERNAME/basketshop-mern.git (push)
```

### **Step 2: Rename Branch (if needed)**

```powershell
# GitHub uses 'main' not 'master'
git branch -M main

# Verify
git branch
# Should show:
# * main
```

### **Step 3: Push to GitHub**

```powershell
# Push your commits
git push -u origin main

# First time will ask for authentication:
# - Can use personal access token
# - Or login with browser
```

### **Step 4: Verify on GitHub**

1. Go to: https://github.com/YOUR_USERNAME/basketshop-mern
2. You should see all your files
3. Verify `.env` files are NOT shown (but `.env.example` is)

---

## 📊 Deployment Strategy

### **Recommended Setup**

```
Your Code
    ↓
GitHub Repository
    ↓
├─→ Frontend (Vercel/Netlify)
├─→ Backend (Railway/Render)
└─→ Database (MongoDB Atlas)
```

### **Why This Architecture?**

| Component | Platform | Reason |
|-----------|----------|--------|
| Frontend | Vercel | Instant deploys from GitHub |
| Backend | Railway | Best Node.js support |
| Database | MongoDB Atlas | Free tier, cloud-based |

---

## 🌐 Production Deployment

### **Phase 1: Prepare Production Secrets**

**Step 1: Generate Strong JWT_SECRET**

```powershell
# Using Node.js (recommended)
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"

# Copy the output (64 characters)
# This is your production JWT_SECRET
```

**Step 2: Create MongoDB Atlas Cluster**

1. Go to: https://www.mongodb.com/cloud/atlas
2. Sign up → Free tier
3. Create cluster (wait 5-10 minutes)
4. Create database user with password
5. Whitelist IPs (or use 0.0.0.0/0)
6. Get connection string:
   ```
   mongodb+srv://username:password@cluster0.xxxxx.mongodb.net/basketshop?retryWrites=true&w=majority
   ```

**Step 3: Save Production Secrets**

Create `backend/.env.production` (LOCAL ONLY - don't commit!):

```env
PORT=5000
NODE_ENV=production
# Replace with your own MongoDB Atlas connection string
MONGO_URI=mongodb+srv://<username>:<password>@<cluster-url>/basketshop?retryWrites=true&w=majority
JWT_SECRET=your_64_char_random_string_from_step1
FRONTEND_URL=https://yourapp.vercel.app
```

---

### **Phase 2: Deploy Backend to Railway**

**Step 1: Create Railway Account**

1. Go to: https://railway.app
2. Sign up with GitHub
3. Click "Authorize Railway"

**Step 2: Create Backend Project**

1. Click "New Project"
2. Select "Deploy from GitHub repo"
3. Authorize GitHub
4. Select: `basketshop` repo
5. Select: `backend` directory (if asked)

**Step 3: Add Environment Variables**

1. Go to: Variables tab
2. Add all from `.env.production`:

```
PORT=5000
NODE_ENV=production
MONGO_URI=mongodb+srv://...
JWT_SECRET=your_secret_here
FRONTEND_URL=https://yourapp.vercel.app  (set after frontend deploy)
```

3. Click "Deploy"

**Step 4: Get Backend URL**

After deployment:
1. Go to: Settings
2. Find: "Domain"
3. Copy URL like: `https://basketshop-backend.railway.app`

**Save this URL** - you'll need it for frontend

---

### **Phase 3: Deploy Frontend to Vercel**

**Step 1: Create Vercel Account**

1. Go to: https://vercel.com
2. Sign up with GitHub

**Step 2: Import Project**

1. Click "Import Project"
2. Paste GitHub URL: `https://github.com/YOUR_USERNAME/basketshop-mern`
3. Select "Configure project"

**Step 3: Build Settings**

| Setting | Value |
|---------|-------|
| Framework | React |
| Root Directory | `frontend` |
| Build Command | `npm run build` |
| Output Directory | `dist` |

**Step 4: Environment Variables**

Add:
```
VITE_API_URL=https://basketshop-backend.railway.app/api
```

(Replace with your actual backend URL from Phase 2)

**Step 5: Deploy**

Click "Deploy" - wait 2-3 minutes

**Step 6: Get Frontend URL**

After deployment:
1. Go to: "Deployment"
2. Copy URL like: `https://basketshop-mern.vercel.app`

**Save this URL** - now update backend

---

### **Phase 4: Update Backend FRONTEND_URL**

1. Go back to Railway backend project
2. Go to: Variables
3. Update: `FRONTEND_URL=https://basketshop-mern.vercel.app`
4. Click "Redeploy"

---

## ✅ Post-Deployment

### **Step 1: Test Production URLs**

**Test Backend:**
```powershell
# Health check
curl https://basketshop-backend.railway.app/api/health

# Should return:
# {"status":"OK","timestamp":"2026-04-30T..."}
```

**Test Frontend:**
```
Open: https://basketshop-mern.vercel.app
Should show: Home page (no errors)
```

### **Step 2: Seed Production Database**

```powershell
# First, run seed locally to test
node backend/scripts/seed.js

# Then manually create admin user in production:
# 1. Use Postman or curl to POST /api/auth/register
# 2. Or use MongoDB Compass to connect to Atlas
```

### **Step 3: Test Complete Flow**

1. ✅ Open: `https://basketshop-mern.vercel.app`
2. ✅ Register new account
3. ✅ Login
4. ✅ Browse products
5. ✅ Add to cart
6. ✅ Checkout (place order)
7. ✅ View order history

---

## 🔄 Continuous Deployment

### **After Deployment Setup**

Every time you push to GitHub:

1. **Backend (Railway):**
   - Automatically rebuilds
   - Takes ~2 minutes

2. **Frontend (Vercel):**
   - Automatically rebuilds
   - Takes ~1-2 minutes

3. **Database:**
   - No changes needed

### **Making Updates**

```powershell
# 1. Make code changes locally
# 2. Test locally

# 3. Commit and push
git add .
git commit -m "Fixed: [description]"
git push

# 4. Wait for auto-deployment
# 5. Test on production URLs
```

---

## 📋 Complete Checklist

### **Before Deploying**
- [ ] All code committed to GitHub
- [ ] `.env` NOT in repository
- [ ] `.env.example` files exist
- [ ] `.gitignore` is correct
- [ ] README.md in repository
- [ ] DEPLOYMENT_SETUP.md in repository

### **Environment Setup**
- [ ] MongoDB Atlas account created
- [ ] Cluster created and running
- [ ] Database user created
- [ ] IP whitelist configured
- [ ] Connection string copied

### **Production Secrets**
- [ ] Strong JWT_SECRET generated
- [ ] Production MONGO_URI ready
- [ ] Frontend/Backend URLs set

### **Deployment**
- [ ] Backend deployed to Railway
- [ ] Frontend deployed to Vercel
- [ ] Environment variables set
- [ ] Backend URL updated in Railway
- [ ] Frontend URL updated in backend

### **Testing**
- [ ] Health check working
- [ ] Login/Register working
- [ ] Products loading
- [ ] Cart working
- [ ] Orders creating
- [ ] Admin dashboard accessible

---

## 🆘 Common Issues

### **Issue: "Cannot connect to MongoDB"**
```
✓ Check: MongoDB Atlas cluster running
✓ Check: Whitelist your IP in Atlas
✓ Check: Connection string has username:password
✓ Check: Database name is correct
```

### **Issue: "Frontend can't call Backend API"**
```
✓ Check: CORS FRONTEND_URL matches frontend domain
✓ Check: VITE_API_URL in frontend .env correct
✓ Check: Backend deployed and running
```

### **Issue: "Environment variables not loading"**
```
✓ Check: Variables tab in Railway/Vercel
✓ Check: Redeploy after adding variables
✓ Check: No typos in variable names
```

### **Issue: "Build failing"**
```
✓ Check: Build logs in deployment
✓ Check: package.json has correct scripts
✓ Check: No missing dependencies
```

---

## 📞 Quick Reference

**GitHub Commands:**
```powershell
# New changes
git status
git add .
git commit -m "Description"
git push

# Check logs
git log

# See branches
git branch
```

**Deployment Platforms:**
- **Frontend:** https://vercel.com
- **Backend:** https://railway.app
- **Database:** https://www.mongodb.com/cloud/atlas

**Your URLs After Deployment:**
```
Frontend: https://basketshop-mern.vercel.app
Backend: https://basketshop-backend.railway.app
API: https://basketshop-backend.railway.app/api
```

---

## 🎓 Best Practices

1. **Commit often** - Small, meaningful commits
2. **Write good commit messages** - Future you will thank you
3. **Keep .env files local** - Use .env.example for templates
4. **Test before pushing** - Avoid broken builds
5. **Use .gitignore** - Don't commit secrets or node_modules
6. **Review code before push** - Catch mistakes early

---

## 🚀 You're Ready!

Your code is production-ready. Follow this guide to:
1. Push to GitHub ✅
2. Deploy to cloud ✅
3. Share portfolio link ✅

Next steps:
1. Create GitHub repo
2. Push your code
3. Deploy to Railway + Vercel
4. Test everything
5. Share link in portfolio

**Good luck! 🎉**
