# Quick Start Guide

## Prerequisites
- Node.js installed
- MongoDB installed and running (or MongoDB Atlas account)

## Setup Steps

### 1. Install Dependencies

Backend:
```bash
cd interactive-portfolio
npm install
```

Frontend (already done):
```bash
cd frontend
npm install
```

### 2. Configure Environment

Backend `.env` is already created with:
- PORT=5000
- MONGODB_URI=mongodb://localhost:27017/portfolio
- JWT_SECRET (change in production!)

Frontend `.env` is already created with:
- REACT_APP_API_URL=http://localhost:5000/api

### 3. Start MongoDB

Local MongoDB:
```bash
mongod
```

Or use MongoDB Atlas and update MONGODB_URI in `.env`

### 4. Create Admin User

```bash
node scripts/createAdmin.js
```

Default credentials:
- Email: admin@example.com
- Password: admin123

### 5. Start Backend

```bash
npm run dev
```

Backend runs on http://localhost:5000

### 6. Start Frontend (new terminal)

```bash
cd frontend
npm start
```

Frontend runs on http://localhost:3000

## Test the Application

1. Visit http://localhost:3000
2. Browse home page (no data yet)
3. Login at http://localhost:3000/login
   - Email: admin@example.com
   - Password: admin123
4. Go to Admin Dashboard
5. Add projects and skills
6. View them on the home page
7. Test contact form

## API Endpoints

Public:
- GET /api/projects
- GET /api/skills
- GET /api/experience
- GET /api/achievements
- POST /api/contact

Protected (requires JWT):
- POST /api/auth/login
- All CRUD operations for projects, skills, etc.

## Troubleshooting

**MongoDB connection error:**
- Make sure MongoDB is running
- Check MONGODB_URI in .env

**CORS errors:**
- Backend and frontend must run on different ports
- Backend: 5000, Frontend: 3000

**Auth not working:**
- Clear localStorage
- Check JWT_SECRET is set
- Verify admin user exists

## Next Steps

- Add more data through admin dashboard
- Customize styling in CSS files
- Add image upload functionality
- Deploy to production
