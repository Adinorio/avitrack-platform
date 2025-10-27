# AVITRACK Docker Setup Guide

## 🚀 Quick Start (Fresh Install)

### **One Command to Rule Them All**

```bash
docker-compose up
```

That's it! This single command will:
- ✅ Pull PostgreSQL image
- ✅ Build backend container with all Python dependencies
- ✅ Build frontend container with all Node.js dependencies
- ✅ Create database volumes
- ✅ Set up networking between services
- ✅ Start all three services (db, backend, frontend)

---

## 📦 What's Included Automatically

### **Backend Dependencies** (from `backend/requirements.txt`)
```
✅ Django==5.0.1
✅ djangorestframework==3.14.0
✅ django-cors-headers==4.3.1
✅ djangorestframework-simplejwt==5.3.0
✅ psycopg2-binary==2.9.9 (PostgreSQL adapter)
✅ Pillow==12.0.0 (Image processing)
✅ PyJWT==2.10.1 (Authentication)
✅ Plus all other dependencies
```

### **Frontend Dependencies** (from `frontend/package.json`)
```
✅ Vue.js 3
✅ Vite
✅ Element Plus
✅ Pinia
✅ Vue Router
✅ Axios
✅ vue-i18n
✅ Plus all other dependencies
```

---

## 🎯 Complete Fresh Install Process

### **Step 1: Clone Repository**
```bash
git clone <your-repo-url>
cd avitrack-platform
```

### **Step 2: Start Docker Services**
```bash
# First time setup
docker-compose up -d --build

# Subsequent runs (when code changes)
docker-compose up -d
```

### **Step 3: Run Migrations (First Time Only)**
```bash
docker-compose exec backend python manage.py migrate
```

### **Step 4: Create Superuser (First Time Only)**
```bash
docker-compose exec backend python create_superuser.py
```

**Default Login:**
- **Employee ID:** `010101`
- **Password:** `Avitrack123!`

### **Step 5: Access Application**
- **Frontend:** http://localhost:5173
- **Backend API:** http://localhost:8000
- **Health Check:** http://localhost:8000/api/v1/users/health/

---

## 🔄 Daily Development Workflow

### **Start Services**
```bash
docker-compose up
```

### **Stop Services**
```bash
docker-compose down
```

### **View Logs**
```bash
# All services
docker-compose logs -f

# Specific service
docker-compose logs -f backend
docker-compose logs -f frontend
```

### **Rebuild After Dependency Changes**
```bash
# Rebuild backend (if requirements.txt changed)
docker-compose up -d --build backend

# Rebuild frontend (if package.json changed)
docker-compose up -d --build frontend
```

---

## ✅ Verification Checklist

After running `docker-compose up`, verify:

- [ ] All 3 containers running (check `docker-compose ps`)
- [ ] Backend healthy at http://localhost:8000/api/v1/users/health/
- [ ] Frontend accessible at http://localhost:5173
- [ ] No errors in logs (`docker-compose logs`)

---

## 🎯 What Makes This Setup Complete

### **All Requirements Included:**

1. **Database:** PostgreSQL 13 with health checks
2. **Backend:** Django 5.0 + DRF + JWT + CORS
3. **Frontend:** Vue 3 + Vite + Element Plus + i18n
4. **PostgreSQL Driver:** psycopg2-binary installed
5. **Environment Variables:** Configured in docker-compose.yml
6. **Volume Mounting:** Code changes reflect immediately
7. **Auto-Restart:** Services restart on container rebuild

### **Configuration Files:**
- ✅ `docker-compose.yml` - Service orchestration
- ✅ `backend/Dockerfile` - Backend container build
- ✅ `frontend/Dockerfile.dev` - Frontend container build
- ✅ `backend/requirements.txt` - All Python dependencies
- ✅ `frontend/package.json` - All Node.js dependencies

---

## 🆘 Troubleshooting

### **Port Already in Use**
```bash
# Change ports in docker-compose.yml or stop conflicting services
netstat -ano | findstr "8000 5173 5432"
```

### **Docker Not Running**
- Make sure Docker Desktop is installed and running
- Check with: `docker ps`

### **Database Connection Errors**
```bash
# Restart database
docker-compose restart db

# Check database logs
docker-compose logs db
```

### **Frontend Not Loading**
```bash
# Rebuild frontend
docker-compose up -d --build frontend

# Check logs
docker-compose logs frontend
```

### **Backend Import Errors**
```bash
# Rebuild backend
docker-compose up -d --build backend

# Check logs
docker-compose logs backend
```

---

## 📝 Notes

### **For Fresh Install:**
- All dependencies are in `requirements.txt` and `package.json`
- Docker installs everything automatically
- No manual `pip install` or `npm install` needed
- Database is created automatically
- Volumes persist data between restarts

### **Development vs Production:**
- Current `docker-compose.yml` is for **development**
- Uses volume mounting for hot-reload
- Includes dev dependencies
- Uses port mapping for direct access

### **Data Persistence:**
- Database data stored in Docker volume `dev_db_data`
- Survives container restarts
- To reset: `docker-compose down -v` (removes volumes)

---

## 🎉 You're All Set!

**Just run:**
```bash
docker-compose up
```

**Then access:**
- Frontend: http://localhost:5173
- Backend: http://localhost:8000
- Login: 010101 / Avitrack123!

Everything else is automated! 🚀

