# Railway Deployment Guide

## Prerequisites
- GitHub account with repository created
- Railway account (free at railway.app)
- GitHub repo pushed with all code

## Step 1: Create GitHub Repository

```bash
git remote add origin https://github.com/YOUR_USERNAME/task-manager.git
git branch -M main
git push -u origin main
```

## Step 2: Deploy on Railway

### 2.1 Connect to Railway
1. Go to **https://railway.app**
2. Sign up or login
3. Click **"Create New Project"**
4. Select **"Deploy from GitHub repo"**
5. Connect your GitHub account
6. Select **task-manager** repository

### 2.2 Create Backend Service

1. Click **"Add Service"** → **"GitHub Repo"**
2. Search for your **task-manager** repo
3. Set the following:
   - **Service Name**: backend
   - **Root Directory**: backend/
   - **Dockerfile**: Leave empty (Railway auto-detects Node.js)

4. Click **"Deploy"**

### 2.3 Configure Backend Environment Variables

In Railway dashboard, select **backend** service:

1. Go to **"Variables"** tab
2. Add these environment variables:

```
PORT=5000
MONGODB_URI=mongodb+srv://himanshigarg775_db_user:WyJIK6VTj9YYVbKX@cluster0.4lts31z.mongodb.net/taskmanager?retryWrites=true&w=majority
JWT_SECRET=36bb7095689dc0ce5e0563dee05c1e50a94cf1d1e299ff9af05afec631a7975c
NODE_ENV=production
```

**Important:** For production, remove the SSL bypass settings. Use:
```
MONGODB_URI=mongodb+srv://himanshigarg775_db_user:WyJIK6VTj9YYVbKX@cluster0.4lts31z.mongodb.net/taskmanager?retryWrites=true&w=majority
```

### 2.4 Create Frontend Service

1. Click **"Add Service"** → **"GitHub Repo"**
2. Select your **task-manager** repo again
3. Set:
   - **Service Name**: frontend
   - **Root Directory**: frontend/
   - **Build Command**: `npm run build`
   - **Start Command**: `npm install -g serve && serve -s build`

4. Click **"Deploy"**

### 2.5 Configure Frontend Environment Variables

In Railway, select **frontend** service:

1. Go to **"Variables"** tab
2. Add:

```
REACT_APP_API_URL=https://task-manager-backend.railway.app/api
```

Replace `task-manager-backend` with your actual backend Railway domain.

### 2.6 Configure Networking

1. Go to **backend** service → **"Networking"** tab
2. Generate a public URL (Railway does this automatically)
3. Copy the backend URL
4. Update **frontend** service variables with this URL

## Step 3: Verify Deployment

1. Wait for both services to build and deploy (usually 2-5 minutes)
2. Open the **frontend** public URL in your browser
3. You should see the login page
4. Test signup and app functionality

## Common Issues & Solutions

**Frontend shows "Cannot reach API":**
- Verify backend URL in frontend environment variables
- Check backend service is running (green status)
- Ensure API URL has `/api` at the end

**Backend MongoDB connection fails:**
- Verify MongoDB Atlas IP whitelist includes Railway IPs
- Add `0.0.0.0/0` to allow all IPs
- Check credentials are correct

**Build fails on Railway:**
- Check build logs in Railway dashboard
- Ensure root directory is correct
- Verify package.json exists in that directory

## Environment Variables for Production

**Backend (.env):**
```
PORT=5000
MONGODB_URI=mongodb+srv://[user]:[pass]@[cluster].mongodb.net/taskmanager?retryWrites=true&w=majority
JWT_SECRET=36bb7095689dc0ce5e0563dee05c1e50a94cf1d1e299ff9af05afec631a7975c
NODE_ENV=production
```

**Frontend (.env):**
```
REACT_APP_API_URL=https://YOUR_BACKEND_RAILWAY_URL/api
```

## Troubleshooting

**View Logs:**
- Railway Dashboard → Service → "Logs" tab
- Shows real-time deployment and runtime errors

**Redeploy:**
- Push changes to GitHub
- Railway automatically redeploys on push

**Restart Service:**
- Railway Dashboard → Service → Click restart button

## After Deployment

- Test all features: signup, create project, create task
- Monitor logs for any errors
- Share your live app URL!

Your deployed app URL will be something like:
- Frontend: `https://task-manager-frontend.railway.app`
- Backend: `https://task-manager-backend.railway.app/api`

