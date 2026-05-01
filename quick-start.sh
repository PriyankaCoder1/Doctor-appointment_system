#!/bin/bash

# Online Doctor Appointment System - Quick Start Script
# This script will help you set up the project quickly

echo "🏥 Online Doctor Appointment System - Quick Start"
echo "=================================================="

# Check if MySQL is running
echo "📋 Checking prerequisites..."

# Check Java
if ! command -v java &> /dev/null; then
    echo "❌ Java is not installed. Please install Java 17+"
    exit 1
else
    echo "✅ Java found: $(java -version 2>&1 | head -n 1)"
fi

# Check Maven
if ! command -v mvn &> /dev/null; then
    echo "❌ Maven is not installed. Please install Maven 3.6+"
    exit 1
else
    echo "✅ Maven found: $(mvn -version 2>&1 | head -n 1)"
fi

# Check Node.js
if ! command -v node &> /dev/null; then
    echo "❌ Node.js is not installed. Please install Node.js 18+"
    exit 1
else
    echo "✅ Node.js found: $(node --version)"
fi

# Check MySQL
if ! command -v mysql &> /dev/null; then
    echo "❌ MySQL is not installed. Please install MySQL 8.0+"
    exit 1
else
    echo "✅ MySQL found: $(mysql --version)"
fi

echo ""
echo "🚀 Starting setup process..."

# Step 1: Database Setup
echo "📊 Setting up database..."
read -p "Enter MySQL root password: " mysql_password

# Create database and tables
echo "Creating database schema..."
mysql -u root -p$mysql_password < database/schema.sql

if [ $? -eq 0 ]; then
    echo "✅ Database schema created successfully"
else
    echo "❌ Failed to create database schema"
    exit 1
fi

# Insert sample data
echo "Inserting sample data..."
mysql -u root -p$mysql_password < database/sample_data.sql

if [ $? -eq 0 ]; then
    echo "✅ Sample data inserted successfully"
else
    echo "❌ Failed to insert sample data"
    exit 1
fi

# Step 2: Backend Setup
echo ""
echo "🔧 Setting up backend..."

# Update application.properties with MySQL password
echo "Updating database configuration..."
sed -i "s/spring.datasource.password=password/spring.datasource.password=$mysql_password/" backend/src/main/resources/application.properties

# Build backend
echo "Building backend application..."
cd backend
mvn clean compile

if [ $? -eq 0 ]; then
    echo "✅ Backend built successfully"
else
    echo "❌ Backend build failed"
    exit 1
fi

# Start backend in background
echo "Starting backend server..."
mvn spring-boot:run > ../backend.log 2>&1 &
BACKEND_PID=$!

# Wait for backend to start
echo "Waiting for backend to start..."
sleep 30

# Check if backend is running
if curl -s http://localhost:8080/api/auth/test > /dev/null; then
    echo "✅ Backend is running on http://localhost:8080"
else
    echo "❌ Backend failed to start"
    kill $BACKEND_PID 2>/dev/null
    exit 1
fi

cd ..

# Step 3: Frontend Setup
echo ""
echo "🌐 Setting up frontend..."

# Create React app if it doesn't exist
if [ ! -d "frontend" ]; then
    echo "Creating React application..."
    npx create-react-app frontend
fi

cd frontend

# Install dependencies
echo "Installing frontend dependencies..."
npm install axios react-router-dom @tailwindcss/forms
npm install -D tailwindcss postcss autoprefixer

# Initialize Tailwind CSS
echo "Configuring Tailwind CSS..."
npx tailwindcss init -p

# Update tailwind.config.js
cat > tailwind.config.js << 'EOF'
module.exports = {
  content: ["./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {},
  },
  plugins: [require('@tailwindcss/forms')],
}
EOF

# Update src/index.css
cat > src/index.css << 'EOF'
@tailwind base;
@tailwind components;
@tailwind utilities;
EOF

# Start frontend in background
echo "Starting frontend development server..."
npm start > ../frontend.log 2>&1 &
FRONTEND_PID=$!

cd ..

# Wait for frontend to start
echo "Waiting for frontend to start..."
sleep 30

# Check if frontend is running
if curl -s http://localhost:3000 > /dev/null; then
    echo "✅ Frontend is running on http://localhost:3000"
else
    echo "❌ Frontend failed to start"
    kill $FRONTEND_PID 2>/dev/null
    kill $BACKEND_PID 2>/dev/null
    exit 1
fi

echo ""
echo "🎉 Setup completed successfully!"
echo "=================================================="
echo "📱 Frontend: http://localhost:3000"
echo "🔧 Backend API: http://localhost:8080/api"
echo "📚 API Documentation: http://localhost:8080/api/swagger-ui.html"
echo ""
echo "🔐 Test Credentials:"
echo "Admin: admin@hospital.com / password123"
echo "Doctor: sarah.johnson@hospital.com / password123"
echo "Patient: john.smith@email.com / password123"
echo ""
echo "📝 Next Steps:"
echo "1. Open http://localhost:3000 in your browser"
echo "2. Register a new account or login with test credentials"
echo "3. Explore the different user roles and features"
echo "4. Check the implementation guide in docs/implementation-guide.md"
echo ""
echo "🛑 To stop the servers, run:"
echo "pkill -f 'spring-boot:run' && pkill -f 'react-scripts'"
echo ""
echo "📋 Logs are available in:"
echo "- Backend: backend.log"
echo "- Frontend: frontend.log" 