# How to Test AVITRACK Backend

> **Status**: Step-by-step testing guide

---

## ✅ What's Ready

1. **Django Backend** - Server running at `http://localhost:8000`
2. **Database** - SQLite with User models created
3. **API Endpoints** - Ready for testing
4. **Admin Interface** - Ready for user management

---

## 🧪 TEST 1: Health Check API (No Auth Required)

**Open your browser or Postman and visit:**

```
http://localhost:8000/api/v1/users/health/
```

**Expected Response:**
```json
{
  "success": true,
  "message": "AVITRACK API is healthy",
  "version": "1.0.0"
}
```

---

## 🧪 TEST 2: Create Superuser (Admin)

**Run this command in your terminal:**

```bash
cd backend
.\venv\Scripts\Activate.ps1
python manage.py createsuperuser
```

**Enter these details:**
```
Employee ID: 010101
Password: Avitrack123
Password (again): Avitrack123
Email: admin@avitrack.com
First name: Super
Last name: Admin
```

**Expected Output:**
```
Superuser created successfully.
```

---

## 🧪 TEST 3: Admin Interface

**Open browser:**
```
http://localhost:8000/admin/
```

**Login with:**
- **Employee ID**: `010101`
- **Password**: `Avitrack123`

**What You'll See:**
- ✅ Users section (list of users)
- ✅ User Preferences section
- ✅ User Activity logs section
- ✅ Django admin interface

**Actions to Test:**
1. Click "Users" → See the superuser you just created
2. Click on your user → See user details
3. Try editing → Change theme, language, etc.
4. Check "User Preferences" → See the preferences table

---

## 🧪 TEST 4: Login API Endpoint

**Test with Postman or curl:**

**Request:**
```bash
POST http://localhost:8000/api/v1/users/login/
Content-Type: application/json

{
  "employee_id": "010101",
  "password": "Avitrack123"
}
```

**Expected Response:**
```json
{
  "success": true,
  "message": "Login successful",
  "access_token": "eyJ0eXAiOiJKV1QiLCJhbGc...",
  "refresh_token": "eyJ0eXAiOiJKV1QiLCJhbGc...",
  "user": {
    "employee_id": "010101",
    "email": "admin@avitrack.com",
    "first_name": "Super",
    "last_name": "Admin",
    "role": "SUPERADMIN",
    "is_active": true
  }
}
```

---

## 🧪 TEST 5: Get Current User (With Auth)

**First, get token from Test 4, then:**

**Request:**
```bash
GET http://localhost:8000/api/v1/users/me/
Authorization: Bearer {your_access_token}
```

**Expected Response:**
```json
{
  "success": true,
  "data": {
    "employee_id": "010101",
    "email": "admin@avitrack.com",
    "first_name": "Super",
    "last_name": "Admin",
    "role": "SUPERADMIN"
  }
}
```

---

## 🧪 TEST 6: User Preferences API

**First, get token from Test 4, then:**

**GET Preferences:**
```bash
GET http://localhost:8000/api/v1/users/preferences/
Authorization: Bearer {your_access_token}
```

**Expected Response:**
```json
{
  "success": true,
  "data": {
    "theme": "light",
    "language": "en",
    "sidebar_collapsed": true,
    "items_per_page": 25,
    "timezone": "Asia/Manila"
  }
}
```

**UPDATE Preferences:**
```bash
PUT http://localhost:8000/api/v1/users/preferences/
Authorization: Bearer {your_access_token}
Content-Type: application/json

{
  "theme": "dark",
  "language": "en",
  "sidebar_collapsed": false,
  "items_per_page": 50
}
```

**Expected Response:**
```json
{
  "success": true,
  "message": "Preferences updated",
  "data": {
    "theme": "dark",
    "sidebar_collapsed": false,
    "items_per_page": 50
  }
}
```

---

## 🔍 Checking Database

**View database tables:**

```bash
cd backend
.\venv\Scripts\Activate.ps1
python manage.py dbshell
```

**In SQLite shell:**
```sql
.tables
-- Should see: users_user, users_preferences, users_activity

SELECT employee_id, first_name, role FROM users_user;
-- Should show your superuser
```

---

## ✅ Success Criteria

If ALL these tests pass:
- ✅ Health check returns success
- ✅ Can create superuser
- ✅ Can login to admin interface
- ✅ Can see user list in admin
- ✅ Login API returns JWT token
- ✅ Preferences API works
- ✅ Database has correct tables

**Then backend is working correctly!** ✅

---

## ⚠️ Common Issues

### Issue: "Server already running"
**Solution**: Kill the old process or use different port
```bash
python manage.py runserver 8001
```

### Issue: "Module not found"
**Solution**: Make sure venv is activated
```bash
.\venv\Scripts\Activate.ps1
```

### Issue: "Migration conflicts"
**Solution**: Delete db.sqlite3 and re-run migrations
```bash
Remove-Item db.sqlite3
python manage.py migrate
```

---

## 📝 What to Tell Me

After testing, tell me:
1. ✅ Which tests passed?
2. ❌ Which tests failed (if any)?
3. 🔍 Any error messages?

I'll fix any issues immediately!

