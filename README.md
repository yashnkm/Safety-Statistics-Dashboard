# Safety Statistics Dashboard

A modern, professional workplace health and safety monitoring dashboard built with React.js frontend and PostgreSQL backend.

## Features

### 📊 Top-level KPI Cards
- Man Days
- Safe Work Hours (Cumulative)
- Lost Time Injuries
- Near Miss Reports

### 🎓 Training Section
- Safety Induction progress (gauge/donut chart)
- Tool Box Talks (bar chart)
- Job-Specific Training (bar chart)
- Training Targets vs Achieved (progress bars)

### ✅ Compliance Section
- Formal Safety Inspections (gauge chart)
- Non-Compliances Raised & Closed (bar chart)
- Safety Observations Raised & Closed (line chart)

### 🚨 Emergency & Audits Section
- Mock Drills conducted (timeline by month)
- Internal Audits completed (bar chart)
- Safe Work Method Statements (count + trend)

### ⚠️ Incidents Section
- Near Miss Reports (trend line)
- First Aid Injuries (bar chart)
- Medical Treatment Injuries (bar chart)
- Lost Time Injuries (detailed statistics)

### 🔍 Filters
- Date Range selector
- Site/Department dropdown
- Real-time data filtering

## Technology Stack

- **Frontend**: React.js, Recharts, Lucide React
- **Backend**: Node.js, Express.js
- **Database**: PostgreSQL
- **Styling**: CSS3 with CSS Variables

## Setup Instructions

### Prerequisites

1. **Node.js** (v14 or higher)
2. **PostgreSQL** (v12 or higher)
3. **Git**

### Installation Steps

1. **Clone the repository:**
   ```bash
   git clone <repository-url>
   cd "PowerBIdashboard application"
   ```

2. **Install dependencies:**
   ```bash
   # Install root dependencies
   npm install

   # Install backend dependencies
   cd backend
   npm install

   # Install frontend dependencies
   cd ../frontend
   npm install

   cd ..
   ```

3. **Setup PostgreSQL Database:**
   
   **Option 1: Using pgAdmin or psql command line:**
   ```sql
   CREATE DATABASE safety_dashboard;
   ```

   **Option 2: Using psql command:**
   ```bash
   psql -U postgres -c "CREATE DATABASE safety_dashboard;"
   ```

4. **Configure Environment Variables:**
   
   Edit `backend/.env` file and update the database password:
   ```env
   DB_HOST=localhost
   DB_PORT=5432
   DB_NAME=safety_dashboard
   DB_USER=postgres
   DB_PASSWORD=your_actual_password_here
   
   PORT=5000
   NODE_ENV=development
   JWT_SECRET=your_jwt_secret_key_here_change_in_production
   CORS_ORIGIN=http://localhost:3000
   ```

5. **Initialize Database Schema:**
   ```bash
   # Connect to PostgreSQL and run the schema file
   psql -U postgres -d safety_dashboard -f backend/database/schema.sql
   
   # Load sample data
   psql -U postgres -d safety_dashboard -f backend/database/sample_data.sql
   ```

6. **Start the Application:**
   ```bash
   # Start both backend and frontend simultaneously
   npm run dev
   
   # OR start them separately:
   # Backend (in one terminal)
   npm run server
   
   # Frontend (in another terminal)
   npm run client
   ```

7. **Access the Dashboard:**
   - Frontend: http://localhost:3000
   - Backend API: http://localhost:5000
   - Health Check: http://localhost:5000/api/health

## API Endpoints

- `GET /api/health` - Health check
- `GET /api/test-db` - Database connection test
- `GET /api/dashboard/kpi` - KPI statistics
- `GET /api/dashboard/training` - Training statistics
- `GET /api/dashboard/compliance` - Compliance statistics
- `GET /api/dashboard/emergency-audits` - Emergency and audit statistics
- `GET /api/dashboard/incidents` - Incident statistics
- `GET /api/dashboard/sites` - Available sites/departments

All endpoints support query parameters for filtering:
- `site_id` - Filter by specific site
- `start_date` - Start date for date range
- `end_date` - End date for date range

## Database Schema

The database includes the following main tables:
- `sites` - Site/department information
- `employees` - Employee records
- `kpi_statistics` - Daily KPI metrics
- `training_records` - Training completions
- `safety_inspections` - Inspection records
- `non_compliances` - Non-compliance incidents
- `safety_observations` - Safety observations
- `mock_drills` - Emergency drill records
- `internal_audits` - Audit records
- `swms_records` - Safe Work Method Statements
- `incidents` - All safety incidents

## Troubleshooting

### Common Issues

1. **Database Connection Failed:**
   - Verify PostgreSQL is running
   - Check database credentials in `.env`
   - Ensure database exists

2. **Port Already in Use:**
   - Change PORT in `backend/.env`
   - Update CORS_ORIGIN accordingly

3. **Frontend Not Loading:**
   - Ensure all dependencies are installed
   - Check console for errors
   - Verify API connection

### Testing Database Connection

```bash
# Test backend API
curl http://localhost:5000/api/health

# Test database connection
curl http://localhost:5000/api/test-db
```

## Development

### Adding New Features

1. **Backend:** Add routes in `backend/routes/`, controllers in `backend/controllers/`
2. **Frontend:** Add components in `frontend/src/components/`
3. **Database:** Update schema in `backend/database/schema.sql`

### Code Structure

```
├── backend/
│   ├── controllers/     # API controllers
│   ├── database/        # Database schema and sample data
│   ├── models/          # Database models
│   ├── routes/          # API routes
│   └── server.js        # Main server file
├── frontend/
│   ├── public/          # Static files
│   └── src/
│       ├── components/  # React components
│       └── services/    # API services
└── package.json         # Root package configuration
```

## License

This project is licensed under the MIT License.

## Support

For support and questions, please refer to the documentation or create an issue in the project repository.