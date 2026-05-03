# Quick Start Guide

## ✅ What's Ready

- Backend: Node.js/Express with all routes & database models
- Frontend: React with all pages & components  
- Database: MongoDB Atlas (connection string configured)

## 🚀 Start Local Development

### Terminal 1: Backend Server
```bash
cd backend
npm start
```
Should show:
- ✓ Server running on port 5000
- ✓ MongoDB Connected: ...

### Terminal 2: Frontend
```bash
cd frontend
npm start
```
Opens: http://localhost:3000

## 🧪 Test the App

**Signup Flow:**
1. Go to http://localhost:3000
2. Click "Sign up"
3. Email: test@example.com
4. Password: Test1234 (must have uppercase, lowercase, number)
5. Click "Sign Up" → Redirects to Dashboard

**Create Project (Admin only):**
1. If first user → automatically Admin role
2. Click "Projects" tab
3. Click "New Project"
4. Fill name & description
5. Click "Create Project"

**Create Task:**
1. Click "Tasks" tab
2. Click "New Task"
3. Select project, set priority & due date
4. Click "Create Task"

**View Dashboard:**
1. Click "Dashboard"
2. See stats: Pending, In Progress, Completed, Overdue

## 🔧 If Backend Won't Connect to MongoDB

Try:
1. Check MongoDB cluster is running on MongoDB Atlas
2. Verify IP whitelist allows your location
3. Regenerate connection string if needed
4. Update backend/.env with new string

## 📦 Files Created

**Backend:**
- models/ (User, Project, Team, Task)
- controllers/ (auth, project, task)
- routes/ (auth, projects, tasks)
- middleware/ (auth, roleCheck)
- server.js, .env

**Frontend:**
- pages/ (Login, Signup, Dashboard, Projects, Tasks)
- components/ (Navbar, ProtectedRoute)
- services/ (api.js)
- context/ (AuthContext)
- styles/ (all CSS files)

## 📝 Next Steps After Local Testing

1. Create GitHub repository
2. Push all code to GitHub
3. Deploy to Railway with:
   - Backend service (Node.js)
   - Frontend service (React build)
   - Environment variables
