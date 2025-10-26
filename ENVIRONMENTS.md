# AVITRACK Environment Setup

This document explains how to set up and use different environments for the AVITRACK application.

## Environment Overview

AVITRACK supports three environments:
- **Development**: Local development environment
- **Staging**: Testing environment that mirrors production
- **Production**: Live production environment

## Backend (Django) Setup

### Backend Architecture

The Django backend follows a clean architecture with all applications organized under an `apps/` directory:

```
backend/
├── apps/                      # Django applications
│   ├── __init__.py           # Apps package
│   ├── users/                # User management & auth
│   │   ├── models.py         # User models
│   │   ├── api_views.py      # REST API views
│   │   ├── serializers.py    # API serializers
│   │   ├── urls.py           # URL routing
│   │   ├── admin.py          # Django admin
│   │   ├── apps.py           # App configuration
│   │   └── tests.py          # Unit tests
│   ├── fauna/                # Species data
│   ├── locations/            # Geographic sites
│   ├── image_processing/     # AI image analysis
│   ├── analytics/            # Data analytics
│   └── admin_system/         # Admin features
├── avitrack/                 # Django project settings
│   ├── settings/             # Environment-specific settings
│   │   ├── development.py    # Development config
│   │   ├── staging.py        # Staging config
│   │   └── production.py     # Production config
│   └── urls.py               # Main URL routing
├── media/                    # User uploaded files
├── logs/                     # Application logs
└── manage.py                 # Django management script
```

### Apps Organization

All Django applications are now organized under the `apps/` directory for better project structure:

- **Clean separation**: Business logic separated from project configuration
- **Scalable**: Easy to add new apps without cluttering the root directory
- **Maintainable**: Clear organization of related functionality
- **Django best practices**: Follows recommended Django project structure

### 1. Environment Variables

Copy the appropriate environment template and configure your variables:

```bash
# Development
cp backend/env.example.development backend/.env.development

# Staging
cp backend/env.example.staging backend/.env.staging

# Production
cp backend/env.example.production backend/.env.production
```

### 2. Running Different Environments

#### Development (Recommended)
Use the provided helper scripts for easy environment setup:

**Windows PowerShell:**
```powershell
cd backend
.\run-dev.ps1 runserver
# Or for other commands:
.\run-dev.ps1 check
.\run-dev.ps1 makemigrations
```

**Windows Command Prompt:**
```batch
cd backend
run-dev.bat runserver
```

**Linux/Mac:**
```bash
cd backend
./run-dev.sh runserver
```

#### Manual Environment Setup
If you prefer manual setup:

```bash
# Development
cd backend
export DJANGO_ENV=development  # Linux/Mac
# or set DJANGO_ENV=development  # Windows
python manage.py runserver

# Staging
export DJANGO_ENV=staging
python manage.py runserver

# Production
export DJANGO_ENV=production
python manage.py runserver
```

### 3. Environment-Specific Settings

Each environment has its own settings file:
- `backend/avitrack/settings/development.py`
- `backend/avitrack/settings/staging.py`
- `backend/avitrack/settings/production.py`

Key differences:
- **Development**: SQLite, DEBUG=True, console email backend
- **Staging**: PostgreSQL, DEBUG=False, SMTP email, SSL enabled
- **Production**: PostgreSQL, DEBUG=False, full security, monitoring

## Frontend (Vue.js) Setup

### 1. Environment Variables

Copy the appropriate environment template:

```bash
# Development
cp frontend/env.development frontend/.env.development

# Staging
cp frontend/env.staging frontend/.env.staging

# Production
cp frontend/env.production frontend/.env.production
```

### 2. Running Different Environments

```bash
cd frontend

# Development (default)
npm run dev

# Staging
npm run dev:staging

# Production
npm run dev:production
```

### 3. Building for Different Environments

```bash
cd frontend

# Development build
npm run build

# Staging build
npm run build:staging

# Production build
npm run build:production
```

## Database Setup

### PostgreSQL Setup (Staging & Production)

1. **Install PostgreSQL** on your system or use a managed service (RDS, etc.)

2. **Create databases**:
```sql
CREATE DATABASE avitrack_staging;
CREATE DATABASE avitrack_prod;
CREATE USER avitrack_user WITH PASSWORD 'your_secure_password';
GRANT ALL PRIVILEGES ON DATABASE avitrack_staging TO avitrack_user;
GRANT ALL PRIVILEGES ON DATABASE avitrack_prod TO avitrack_user;
```

3. **Update environment variables** with your database credentials

4. **Run migrations**:
```bash
cd backend
DJANGO_ENV=staging python manage.py migrate
DJANGO_ENV=production python manage.py migrate
```

## Deployment

### Docker Setup (Recommended)

Create `docker-compose.yml` files for each environment:

```yaml
# docker-compose.staging.yml
version: '3.8'
services:
  db:
    image: postgres:13
    environment:
      POSTGRES_DB: avitrack_staging
      POSTGRES_USER: avitrack_user
      POSTGRES_PASSWORD: staging_password
    volumes:
      - staging_db_data:/var/lib/postgresql/data

  backend:
    build:
      context: ./backend
      dockerfile: Dockerfile
    environment:
      - DJANGO_ENV=staging
    ports:
      - "8000:8000"
    depends_on:
      - db

  frontend:
    build:
      context: ./frontend
      dockerfile: Dockerfile
    environment:
      - NODE_ENV=staging
    ports:
      - "80:80"

volumes:
  staging_db_data:
```

### CI/CD Pipeline

Set up automated deployment:

1. **GitHub Actions** or **GitLab CI** for automated testing and deployment
2. **Environment-specific secrets** for API keys, database credentials
3. **Automated database migrations** on deployment
4. **Health checks** and rollback strategies

### Deployment Scripts

Run deployment scripts from the project root:

```bash
# Staging deployment
./scripts/deploy-staging.sh

# Production deployment
./scripts/deploy-production.sh
```

**Note for Windows users**: The deployment scripts are bash scripts. Use WSL, Git Bash, or convert to PowerShell scripts if needed.

## Environment Variables Reference

### Backend Required Variables

| Variable | Development | Staging | Production |
|----------|-------------|---------|------------|
| `DJANGO_ENV` | development | staging | production |
| `DJANGO_SECRET_KEY` | dev-key | ✅ Required | ✅ Required |
| `DB_NAME` | (SQLite) | ✅ Required | ✅ Required |
| `DB_USER` | (SQLite) | ✅ Required | ✅ Required |
| `DB_PASSWORD` | (SQLite) | ✅ Required | ✅ Required |
| `EMAIL_HOST_USER` | (console) | ✅ Required | ✅ Required |
| `EMAIL_HOST_PASSWORD` | (console) | ✅ Required | ✅ Required |

### Frontend Required Variables

| Variable | Development | Staging | Production |
|----------|-------------|---------|------------|
| `VITE_API_BASE_URL` | http://localhost:8000 | ✅ Required | ✅ Required |
| `VITE_APP_ENV` | development | staging | production |
| `VITE_ANALYTICS_ID` | (empty) | staging-id | production-id |

## Security Checklist

### Pre-Production Checklist

- [ ] `DEBUG = False` in production
- [ ] Secure `SECRET_KEY` set
- [ ] `ALLOWED_HOSTS` configured
- [ ] HTTPS enabled
- [ ] Database credentials secured
- [ ] Email credentials configured
- [ ] Admin URL changed from default
- [ ] Static files served via CDN
- [ ] Monitoring tools configured
- [ ] Backup strategy implemented

### Environment-Specific Security

- **Development**: No sensitive data, console logging
- **Staging**: Mirrors production security, test data only
- **Production**: Full security, real data, monitoring enabled

## Monitoring & Logging

### Production Monitoring

- **Error tracking**: Sentry or similar
- **Performance monitoring**: New Relic or DataDog
- **Log aggregation**: ELK stack or CloudWatch
- **Health checks**: Automated endpoint monitoring

### Log Files

- **Development**: Console output
- **Staging**: `backend/logs/staging.log`
- **Production**: `backend/logs/production.log`

## Troubleshooting

### Common Issues

1. **Environment variables not loading**: Check file naming (`.env.*` vs `env.*`)
2. **Database connection failed**: Verify PostgreSQL credentials
3. **Build fails**: Check Node.js and Python versions
4. **CORS errors**: Verify `ALLOWED_HOSTS` and `CORS_ALLOWED_ORIGINS`

### Environment Detection

To verify which environment is active:

```python
# Backend
from django.conf import settings
print(settings.ENVIRONMENT)  # Should show 'development', 'staging', or 'production'
```

```javascript
// Frontend
console.log(import.meta.env.VITE_APP_ENV)  // Should show environment name
```

## Next Steps

1. Set up your databases for staging and production
2. Configure domain names and SSL certificates
3. Set up CI/CD pipelines
4. Implement monitoring and alerting
5. Create backup and disaster recovery plans
