# 🚀 ThriftWeb - Setup Instructions

## Quick Start Guide

### 1. Frontend Setup (React App)

```bash
# Navigate to frontend
cd thrift-pantry

# Install dependencies
npm install

# Start development server
npm run dev
```

**Frontend will run on:** http://localhost:5173

---

### 2. Backend Setup (Express API)

```bash
# Navigate to backend (in new terminal)
cd thrift-pantry-backend

# Install dependencies
npm install

# Start server
npm start
```

**Backend will run on:** http://localhost:3000

---

### 3. Database Setup (Firebase)

1. **Seed Database:**
   - Open frontend in browser: http://localhost:5173
   - Open browser console (F12)
   - Run: `await window.seedAllRestaurants()`
   - Wait 2-3 minutes for seeding to complete

2. **Test Login:**
   - Business: `saravanabhavan@thriftpantry.com` / `password123`
   - Customer: Create account via Register page

---

### 4. Email Setup (Optional)

1. **Get SendGrid API Key:**
   - Sign up at https://sendgrid.com
   - Create API key

2. **Configure Backend:**
   - Edit `thrift-pantry-backend/.env` file
   - Add: `SENDGRID_API_KEY=your_api_key_here`

3. **Test Email:**
   - Visit: http://localhost:3000/api/test-email?email=your@email.com

---

## 🎯 That's It!

- **Frontend:** http://localhost:5173 (Customer & Business Portal)
- **Backend:** http://localhost:3000 (Email Service)
- **Firebase:** Auto-configured (database already setup)

### Need Help?
- Check `QUICK_START.md` for detailed setup
- Check `LOGIN_CREDENTIALS.md` for test accounts
- Check Firebase Console for data verification

**Happy coding!** 🚀
