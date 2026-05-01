@echo off
setlocal enabledelayedexpansion

echo 🏥 Online Doctor Appointment System - Quick Start
echo ==================================================

REM Check prerequisites
echo 📋 Checking prerequisites...

REM Check Java
java -version >nul 2>&1
if %errorlevel% neq 0 (
    echo ❌ Java is not installed. Please install Java 17+
    pause
    exit /b 1
) else (
    echo ✅ Java found
)

REM Check Maven
mvn -version >nul 2>&1
if %errorlevel% neq 0 (
    echo ❌ Maven is not installed. Please install Maven 3.6+
    pause
    exit /b 1
) else (
    echo ✅ Maven found
)

REM Check Node.js
node --version >nul 2>&1
if %errorlevel% neq 0 (
    echo ❌ Node.js is not installed. Please install Node.js 18+
    pause
    exit /b 1
) else (
    echo ✅ Node.js found
)

REM Check MySQL
mysql --version >nul 2>&1
if %errorlevel% neq 0 (
    echo ❌ MySQL is not installed. Please install MySQL 8.0+
    pause
    exit /b 1
) else (
    echo ✅ MySQL found
)

echo.
echo 🚀 Starting setup process...

REM Step 1: Database Setup
echo 📊 Setting up database...
set /p mysql_password="Enter MySQL root password: "

REM Create database and tables
echo Creating database schema...
mysql -u root -p%mysql_password% < database\schema.sql
if %errorlevel% neq 0 (
    echo ❌ Failed to create database schema
    pause
    exit /b 1
) else (
    echo ✅ Database schema created successfully
)

REM Insert sample data
echo Inserting sample data...
mysql -u root -p%mysql_password% < database\sample_data.sql
if %errorlevel% neq 0 (
    echo ❌ Failed to insert sample data
    pause
    exit /b 1
) else (
    echo ✅ Sample data inserted successfully
)

REM Step 2: Backend Setup
echo.
echo 🔧 Setting up backend...

REM Update application.properties with MySQL password
echo Updating database configuration...
powershell -Command "(Get-Content backend\src\main\resources\application.properties) -replace 'spring.datasource.password=password', 'spring.datasource.password=%mysql_password%' | Set-Content backend\src\main\resources\application.properties"

REM Build backend
echo Building backend application...
cd backend
mvn clean compile
if %errorlevel% neq 0 (
    echo ❌ Backend build failed
    pause
    exit /b 1
) else (
    echo ✅ Backend built successfully
)

REM Start backend in background
echo Starting backend server...
start /B mvn spring-boot:run > ..\backend.log 2>&1

REM Wait for backend to start
echo Waiting for backend to start...
timeout /t 30 /nobreak >nul

REM Check if backend is running
curl -s http://localhost:8080/api/auth/test >nul 2>&1
if %errorlevel% neq 0 (
    echo ❌ Backend failed to start
    pause
    exit /b 1
) else (
    echo ✅ Backend is running on http://localhost:8080
)

cd ..

REM Step 3: Frontend Setup
echo.
echo 🌐 Setting up frontend...

REM Create React app if it doesn't exist
if not exist "frontend" (
    echo Creating React application...
    npx create-react-app frontend
)

cd frontend

REM Install dependencies
echo Installing frontend dependencies...
npm install axios react-router-dom @tailwindcss/forms
npm install -D tailwindcss postcss autoprefixer

REM Initialize Tailwind CSS
echo Configuring Tailwind CSS...
npx tailwindcss init -p

REM Update tailwind.config.js
echo module.exports = { > tailwind.config.js
echo   content: ["./src/**/*.{js,jsx,ts,tsx}"], >> tailwind.config.js
echo   theme: { >> tailwind.config.js
echo     extend: {}, >> tailwind.config.js
echo   }, >> tailwind.config.js
echo   plugins: [require('@tailwindcss/forms')], >> tailwind.config.js
echo } >> tailwind.config.js

REM Update src/index.css
echo @tailwind base; > src\index.css
echo @tailwind components; >> src\index.css
echo @tailwind utilities; >> src\index.css

REM Start frontend in background
echo Starting frontend development server...
start /B npm start > ..\frontend.log 2>&1

cd ..

REM Wait for frontend to start
echo Waiting for frontend to start...
timeout /t 30 /nobreak >nul

REM Check if frontend is running
curl -s http://localhost:3000 >nul 2>&1
if %errorlevel% neq 0 (
    echo ❌ Frontend failed to start
    pause
    exit /b 1
) else (
    echo ✅ Frontend is running on http://localhost:3000
)

echo.
echo 🎉 Setup completed successfully!
echo ==================================================
echo 📱 Frontend: http://localhost:3000
echo 🔧 Backend API: http://localhost:8080/api
echo 📚 API Documentation: http://localhost:8080/api/swagger-ui.html
echo.
echo 🔐 Test Credentials:
echo Admin: admin@hospital.com / password123
echo Doctor: sarah.johnson@hospital.com / password123
echo Patient: john.smith@email.com / password123
echo.
echo 📝 Next Steps:
echo 1. Open http://localhost:3000 in your browser
echo 2. Register a new account or login with test credentials
echo 3. Explore the different user roles and features
echo 4. Check the implementation guide in docs\implementation-guide.md
echo.
echo 🛑 To stop the servers, close the command windows or run:
echo taskkill /f /im java.exe
echo taskkill /f /im node.exe
echo.
echo 📋 Logs are available in:
echo - Backend: backend.log
echo - Frontend: frontend.log

pause 