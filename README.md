# AVITRACK - Biodiversity CRM System

> **Modern Biodiversity Management Platform**: Django + Vue.js + PostgreSQL

---

## 🎯 Project Overview

AVITRACK is a comprehensive biodiversity CRM system that transforms traditional wildlife data management (spreadsheets, paper records) into a **modern, efficient digital platform** for researchers and conservationists.

### **Core Problem Solved**
- ❌ **Traditional**: Spreadsheets, paper records, fragmented databases
- ❌ **Chaotic Data Storage**: Unorganized species records across systems
- ❌ **Research Bottlenecks**: Scientists struggling with data access
- ✅ **AVITRACK Solution**: Centralized database, modern interfaces, real-time analytics

---

## 🏗️ Technology Stack

### **Backend**
- **Django 5.0+**: Python web framework
- **Django REST Framework**: RESTful API layer
- **PostgreSQL 14+**: Production database
- **SQLite**: Development database
- **JWT Authentication**: Secure token-based auth

### **Frontend**
- **Vue.js 3**: Modern reactive framework
- **Pinia**: State management
- **Element Plus**: UI component library
- **Chart.js**: Data visualization
- **Axios**: HTTP client

### **AI/ML**
- **YOLO/Ultralytics**: Bird detection models
- **6 Target Species**: Chinese Egret, Great Egret, Intermediate Egret, Little Egret, Cattle Egret, Pacific Reef Heron

---

## 📁 Project Structure

```
avitrack/
├── backend/           # Django API backend
├── frontend/          # Vue.js frontend application
├── docs/              # Documentation
├── scripts/           # Utility scripts
└── README.md          # This file
```

---

## 🚀 Quick Start

### **Prerequisites**
- Python 3.10+
- Node.js 18+
- PostgreSQL 14+ (or SQLite for development)
- Git

### **Backend Setup**

```bash
cd backend/
python -m venv venv
source venv/bin/activate  # Linux/Mac
venv\Scripts\activate     # Windows

pip install -r requirements.txt
python manage.py migrate
python manage.py createsuperuser
python manage.py runserver
```

### **Frontend Setup**

```bash
cd frontend/
npm install
npm run dev
```

---

## 📋 Core Features

### **1. User Management**
- Role-based access control (SUPERADMIN, ADMIN, FIELD_WORKER)
- Auto-generated employee IDs (YY-MMDD-NNN format)
- Bulk user operations
- Audit logging

### **2. Species Management**
- Species catalog with images
- Family categorization
- IUCN status tracking
- Archive functionality

### **3. Site & Census Management**
- Hierarchical data (Site → Year → Month → Census → Observations)
- GPS coordinate tracking
- Excel import/export
- Auto-calculation of totals

### **4. AI Image Processing**
- 5-stage workflow: CAPTURE → CLARIFY → ORGANIZE → REFLECT → ENGAGE
- YOLO bird detection
- Bounding box visualization
- Approval/rejection workflow
- Allocate results to census data

### **5. Analytics & Reporting**
- Species distribution charts
- Population trend analysis
- Site performance metrics
- PDF/Excel export

---

## 🔐 Default Credentials

**Super Admin**:
- Employee ID: `010101`
- Password: `Avitrack123`

⚠️ **Change password on first login!**

---

## 📚 Documentation

- **[MVP Implementation Plan](docs/AVITRACK_MVP_IMPLEMENTATION_PLAN.md)**: Complete development roadmap
- **[System Documentation](docs/AVITRACK_COMPLETE_SYSTEM_DOCUMENTATION.md)**: Architecture and features
- **[Additional Details](docs/AVITRACK_ADDITIONAL_DETAILS.md)**: Sub-features and workflows

---

## 🛠️ Development

### **API Endpoints**
Base URL: `http://localhost:8000/api/v1/`

- Authentication: `/api/v1/auth/login/`
- Users: `/api/v1/users/`
- Species: `/api/v1/species/`
- Sites: `/api/v1/sites/`
- Census: `/api/v1/census/`
- Image Processing: `/api/v1/image-processing/`
- Analytics: `/api/v1/analytics/`

### **Environment Variables**
Create `.env` file in `backend/`:

```env
SECRET_KEY=your-secret-key
DEBUG=True
DATABASE_URL=postgresql://user:password@localhost/avitrack
JWT_SECRET_KEY=your-jwt-secret
```

---

## 📊 Database Schema

### **Core Models**
- `User`: Authentication and roles
- `Species`: Bird species catalog
- `BirdFamily`: Taxonomic families
- `Site`: Monitoring locations
- `Census`: Survey records
- `CensusObservation`: Species counts
- `ImageUpload`: Uploaded images
- `ProcessingResult`: AI detection results

---

## 🔄 Development Phases

- ✅ **Phase 1** (Weeks 1-4): Authentication & User Management
- ⏳ **Phase 2** (Weeks 5-8): Species & Site Management
- ⏳ **Phase 3** (Weeks 9-12): AI Image Processing
- ⏳ **Phase 4** (Weeks 13-16): Analytics & Reporting

---

## 🤝 Contributing

1. Create feature branch: `git checkout -b feature/amazing-feature`
2. Commit changes: `git commit -m 'Add amazing feature'`
3. Push to branch: `git push origin feature/amazing-feature`
4. Open Pull Request

---

## 📝 License

Copyright © 2025 AVITRACK Project

---

## 📞 Support

For questions or issues:
- Check documentation in `docs/` folder
- Review [MVP Implementation Plan](docs/AVITRACK_MVP_IMPLEMENTATION_PLAN.md)
- Open an issue on GitHub

---

**Built with ❤️ for biodiversity conservation**

