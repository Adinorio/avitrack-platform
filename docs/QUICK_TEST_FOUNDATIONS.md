# Quick Test Guide - Foundation Systems

## If you can't login, try these steps:

### Step 1: Stop and Restart Dev Servers

**Frontend** (in `frontend/` directory):
```bash
# Stop current process (Ctrl+C if running)
cd frontend
npm run dev
```

**Backend** (in `backend/` directory):
```bash
# Stop current process (Ctrl+C if running)  
cd backend
.\venv\Scripts\Activate.ps1
python manage.py runserver
```

### Step 2: Check Browser Console

Open browser DevTools (F12) → Console tab

**Look for errors like**:
- "Cannot find module 'vue-i18n'"
- "localStorage is not defined"
- "useI18n must be called within setup()"

### Step 3: Common Issues & Fixes

#### Issue: "Cannot find module 'vue-i18n'"

**Fix**: 
```bash
cd frontend
npm install vue-i18n@9
```

#### Issue: Module import errors

**Fix**: Clear node_modules and reinstall
```bash
cd frontend
Remove-Item -Recurse -Force node_modules, package-lock.json
npm install
npm run dev
```

#### Issue: Login page not loading

**Check**: Make sure you're accessing `http://localhost:5173/` (not :5174 or other port)

### Step 4: Test Basic Functionality

1. **Open**: http://localhost:5173/login
2. **Login with**: 010101 / Avitrack123!
3. **Should redirect to**: /app/dashboard

---

## Verification Checklist

- [ ] Frontend dev server running on port 5173
- [ ] Backend server running on port 8000
- [ ] No errors in browser console
- [ ] Login page shows "AVITRACK" title
- [ ] Can enter credentials
- [ ] Can click Login button
- [ ] After login, redirects to dashboard

---

## If Still Having Issues

Check these files haven't been corrupted:
1. `frontend/src/main.ts` - Should import i18n
2. `frontend/src/i18n/index.ts` - Should export i18n
3. `frontend/src/views/LoginView.vue` - Should use t() for translations

Make sure vue-i18n is installed:
```bash
cd frontend
npm list vue-i18n
```

If not installed:
```bash
npm install vue-i18n@9
```

