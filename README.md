# 🏥 Online Doctor Appointment System

A full-stack web application for managing doctor appointments with role-based access control.

## 🛠️ Tech Stack

### Backend
- **Spring Boot 3.x** - Main framework
- **Spring Security + JWT** - Authentication & Authorization
- **Spring Data JPA** - Database operations
- **MySQL 8.0** - Database
- **Lombok** - Reduce boilerplate code
- **Swagger/OpenAPI** - API documentation
- **ModelMapper** - DTO mapping

### Frontend
- **React 18** - UI framework
- **Axios** - HTTP client
- **React Router** - Navigation
- **TailwindCSS** - Styling
- **Formik + Yup** - Form handling & validation

## 📁 Project Structure

```
Online_Doctor_Appointment_System/
├── backend/                 # Spring Boot application
│   ├── src/main/java/
│   │   └── com/doctorapp/
│   │       ├── controller/  # REST controllers
│   │       ├── service/     # Business logic
│   │       ├── repository/  # Data access layer
│   │       ├── model/       # JPA entities
│   │       ├── dto/         # Data transfer objects
│   │       ├── config/      # Configuration classes
│   │       ├── exception/   # Custom exceptions
│   │       └── util/        # Utility classes
│   └── src/main/resources/
│       └── application.properties
├── frontend/                # React application
│   ├── src/
│   │   ├── components/      # Reusable components
│   │   ├── pages/          # Page components
│   │   ├── services/       # API services
│   │   ├── utils/          # Utility functions
│   │   └── App.js          # Main app component
│   └── package.json
├── database/               # Database scripts
│   ├── schema.sql         # Database schema
│   └── sample_data.sql    # Sample data
└── docs/                  # Documentation
    ├── api-docs.md        # API documentation
    └── setup-guide.md     # Setup instructions
```

## 🎯 Features

### 👤 User Roles
- **Admin**: Manage doctors, specialties, view all appointments
- **Doctor**: Set availability, view/manage appointments
- **Patient**: Book appointments, view medical history

### 🔧 Core Functionality
- User authentication & authorization
- Doctor registration & profile management
- Appointment booking & management
- Availability scheduling
- Role-based dashboard access
- Real-time appointment status updates

## 🚀 Quick Start

### Prerequisites
- Java 17+
- Node.js 18+
- MySQL 8.0+
- Maven 3.6+

### Backend Setup
```bash
cd backend
mvn spring-boot:run
```

### Frontend Setup
```bash
cd frontend
npm install
npm start
```

## 📚 Implementation Steps

1. **Database Design** - Create ERD and schema
2. **Backend Setup** - Spring Boot project structure
3. **Authentication** - JWT-based auth system
4. **Core APIs** - CRUD operations for all entities
5. **Frontend Setup** - React project structure
6. **UI Components** - Reusable components
7. **Integration** - Connect frontend with backend
8. **Testing** - Unit and integration tests
9. **Deployment** - Production deployment

## 🔐 API Endpoints

### Authentication
- `POST /api/auth/register` - User registration
- `POST /api/auth/login` - User login

### Admin APIs
- `GET /api/admin/doctors` - List all doctors
- `POST /api/admin/doctors` - Add new doctor
- `GET /api/admin/specialties` - List specialties

### Doctor APIs
- `GET /api/doctor/appointments` - View appointments
- `PUT /api/doctor/availability` - Set availability
- `PUT /api/doctor/appointments/{id}/status` - Update appointment status

### Patient APIs
- `GET /api/patient/doctors` - Search doctors
- `POST /api/patient/appointments` - Book appointment
- `GET /api/patient/appointments` - View appointments
- `DELETE /api/patient/appointments/{id}` - Cancel appointment

## 📝 License

This project is licensed under the MIT License. 