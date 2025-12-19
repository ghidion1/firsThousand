# 🚀 Quick Start - 2 Minutes to Running

## Prerequisites
- Node.js & npm installed
- PHP 8+ and Laravel installed
- Google OAuth credentials (optional for testing email auth)

## Copy-Paste Commands

### 1. Set Google Credentials (backend/.env)
```env
GOOGLE_CLIENT_ID=your_client_id_here
GOOGLE_CLIENT_SECRET=your_client_secret_here
GOOGLE_REDIRECT_URI=http://localhost:8000/auth/google/callback
CORS_ALLOWED_ORIGINS=http://localhost:5000,http://localhost:5173
```

### 2. Setup Backend (Run Once)
```bash
cd backend
php artisan migrate
```

### 3. Start Backend
```bash
cd backend
php artisan serve --host=127.0.0.1 --port=8000
```

### 4. Start Frontend (New Terminal)
```bash
cd client
npm run dev
```

### 5. Open in Browser
```
http://localhost:5173
```

---

## 🎯 Test Scenarios

### Test Email Registration
1. Go to Landing page
2. Click "Register" tab
3. Fill form:
   - Name: John Doe
   - Email: john@example.com
   - Password: Test123!
4. Click "Create Account"
5. ✅ You should be logged in and redirected to dashboard

### Test Email Login
1. Click "Login" tab
2. Enter:
   - Email: john@example.com
   - Password: Test123!
3. Click "Sign In"
4. ✅ You should be redirected to dashboard

### Test Google OAuth
1. Click "Login with Google" button
2. Sign in with Google account
3. Authorize the app
4. ✅ You should be redirected to dashboard

---

## 🔗 Important URLs

| Service | URL |
|---------|-----|
| Frontend | http://localhost:5173 |
| Backend | http://localhost:8000 |
| API | http://localhost:8000/api |
| Google Auth | http://localhost:8000/auth/google |

---

## 📱 API Quick Reference

### Register
```
POST /api/auth/register
Body: { name, email, password }
```

### Login
```
POST /api/auth/login
Body: { email, password }
```

### Logout
```
POST /api/auth/logout
Header: Authorization: Bearer {token}
```

### Get User
```
GET /api/auth/user
Header: Authorization: Bearer {token}
```

---

## ❌ Common Issues & Fixes

| Issue | Fix |
|-------|-----|
| "Cannot GET /auth/google" | Start backend: `php artisan serve` |
| CORS error | Check .env CORS_ALLOWED_ORIGINS |
| "Email already exists" | Reset DB: `php artisan migrate:fresh` |
| OAuth redirect fails | Verify callback URL in Google Console |
| Forms not working | Check browser Console (F12) for errors |

---

## 📚 Documentation Files

- **SETUP_COMPLETE.md** - Full setup guide with all details
- **GOOGLE_OAUTH_SETUP.md** - Authentication setup & troubleshooting
- **GOOGLE_OAUTH_SETUP.md** - API endpoints documentation

---

## ✨ Features Ready to Use

✅ Email/Password Registration
✅ Email/Password Login
✅ Google OAuth Login
✅ Protected Dashboards
✅ User Profiles
✅ Automatic Redirect to Login
✅ Error Handling & Validation
✅ Loading States
✅ Responsive Design
✅ Dark Mode Support

---

**Happy coding! 🎉**
