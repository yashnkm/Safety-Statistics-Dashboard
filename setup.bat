@echo off
echo Setting up Safety Statistics Dashboard...
echo.

echo Installing root dependencies...
call npm install
if %errorlevel% neq 0 (
    echo Error installing root dependencies
    pause
    exit /b 1
)

echo Installing backend dependencies...
cd backend
call npm install
if %errorlevel% neq 0 (
    echo Error installing backend dependencies
    pause
    exit /b 1
)

echo Installing frontend dependencies...
cd ..\frontend
call npm install
if %errorlevel% neq 0 (
    echo Error installing frontend dependencies
    pause
    exit /b 1
)

cd ..

echo.
echo Setup completed successfully!
echo.
echo Next steps:
echo 1. Make sure PostgreSQL is running
echo 2. Create database: CREATE DATABASE safety_dashboard;
echo 3. Update backend/.env with your database password
echo 4. Run database schema: psql -U postgres -d safety_dashboard -f backend/database/schema.sql
echo 5. Load sample data: psql -U postgres -d safety_dashboard -f backend/database/sample_data.sql
echo 6. Start the application: npm run dev
echo.
echo The dashboard will be available at:
echo Frontend: http://localhost:3000
echo Backend API: http://localhost:5000
echo.
pause