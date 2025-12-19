# Authentication Setup Guide

Your Product Designer app now supports multiple authentication methods:
- **Google OAuth** (Social login)
- **Email & Password** (Traditional registration and login)

## Quick Start

### 1. Get Your Google OAuth Credentials

1. Go to [Google Cloud Console](https://console.cloud.google.com/)
2. Create a new project or select an existing one
3. Enable the **Google+ API**
4. Go to "APIs & Services" > "Credentials"
5. Click "Create Credentials" > "OAuth 2.0 Client IDs"
6. Configure OAuth consent screen if prompted
7. Choose **Web application** as the application type
8. Add authorized redirect URIs:
   - `http://localhost:8000/auth/google/callback`
9. Save and copy the **Client ID** and **Client Secret**

### 2. Configure Backend Environment

1. Open `backend/.env`
2. Update with your Google credentials:

```env
GOOGLE_CLIENT_ID=your_actual_google_client_id_here
GOOGLE_CLIENT_SECRET=your_actual_google_client_secret_here
GOOGLE_REDIRECT_URI=http://localhost:8000/auth/google/callback

# CORS Configuration
CORS_ALLOWED_ORIGINS=http://localhost:5000,http://localhost:5173
```

### 3. Run Database Migrations

```bash
cd backend
php artisan migrate
```

### 4. Start the Applications

**Terminal 1 - Backend:**
```bash
cd backend
php artisan serve --host=127.0.0.1 --port=8000
```

**Terminal 2 - Frontend:**
```bash
cd client
npm run dev
```

Visit `http://localhost:5173` or `http://localhost:5000`

## Features

### ✅ Google OAuth Login
- One-click Google sign-in
- Automatic user creation on first login
- User profile with avatar
- Secure token authentication

### ✅ Email & Password Authentication
- User registration with validation
- Email/password login
- Password confirmation validation
- Form error handling

### ✅ Protected Routes
- Dashboard
- CV Builder
- Interview Module
- Skills Module
- Onboarding

## API Endpoints

### Authentication

**Register:**
```bash
POST /api/auth/register
Content-Type: application/json

{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "password123"
}
```

**Login:**
```bash
POST /api/auth/login
Content-Type: application/json

{
  "email": "john@example.com",
  "password": "password123"
}
```

**Logout:**
```bash
POST /api/auth/logout
Authorization: Bearer {token}
```

**Get User:**
```bash
GET /api/auth/user
Authorization: Bearer {token}
```

## How It Works

### Frontend (React)
1. User enters email/password or clicks "Login with Google"
2. For email auth: Form submits to `/api/auth/login` or `/api/auth/register`
3. For Google: Redirects to Google OAuth endpoint
4. Backend returns JWT token and user data
5. Token stored in localStorage
6. User redirected to dashboard

### Backend (Laravel)
1. **Email Auth:** Validates credentials, creates token with Laravel Sanctum
2. **Google OAuth:** 
   - Redirects to Google
   - Receives callback with Google user data
   - Creates or updates user
   - Returns token to frontend

## Security Notes

- ✅ Passwords hashed with bcrypt
- ✅ OAuth tokens handled server-side
- ✅ API protected with Laravel Sanctum middleware
- ✅ CORS configured for localhost
- ⚠️ For production:
  - Use HTTPS
  - Move to httpOnly cookies instead of localStorage
  - Set proper CORS origins
  - Update redirect URIs to production domain
  - Use environment-specific configurations

## Troubleshooting

### "redirect_uri_mismatch"
- Ensure the callback URL in Google Console matches exactly
- Must be: `http://localhost:8000/auth/google/callback`

### "Invalid client"
- Check Client ID and Secret in `.env`
- Verify they're from the correct Google project

### CORS errors
- Backend must allow frontend origin
- Check `CORS_ALLOWED_ORIGINS` in `.env`

### "Email already exists"
- Use a different email or clear database with `php artisan migrate:fresh`

### Login form not working
- Check browser console for errors
- Verify backend is running on `http://localhost:8000`
- Check API endpoint URLs in AuthContext

## Database

The app uses SQLite by default:
```env
DB_CONNECTION=sqlite
DB_DATABASE=database/database.sqlite
```

To reset database:
```bash
cd backend
php artisan migrate:fresh
```

## Next Steps

1. Add email verification
2. Add password reset functionality
3. Implement social login for other providers (GitHub, Microsoft)
4. Add two-factor authentication
5. Implement user profile management