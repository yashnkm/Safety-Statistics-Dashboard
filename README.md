# Safety Statistics Dashboard

A modern, professional workplace health and safety monitoring dashboard built with React.js, TypeScript, and PostgreSQL.

## Features

### 🚀 Modern Dashboard Interface
- Clean, minimal design with corporate color scheme
- Responsive layout that works on all devices
- Real-time data updates with professional charts and gauges

### 📊 Comprehensive Safety Monitoring
- **KPI Cards**: Man Days, Safe Work Hours, Lost Time Injuries, Near Miss Reports
- **Training Section**: Safety Induction progress, Tool Box Talks, Job-Specific Training
- **Compliance Section**: Safety Inspections, Non-Compliances, Safety Observations
- **Emergency & Audits**: Mock Drills, Internal Audits, Safe Work Method Statements
- **Incidents Section**: Near Miss Reports, First Aid Injuries, Medical Treatment Injuries

### 🎯 Interactive Features
- Site/Department filtering
- Date range selection (7, 30, 90 days)
- Real-time data refresh
- Professional charts and visualizations

## Tech Stack

### Frontend
- **React 18** with TypeScript
- **Tailwind CSS** for styling
- **Shadcn/ui** components
- **Recharts** for data visualization
- **Axios** for API communication

### Backend
- **Node.js** with Express.js
- **PostgreSQL** database
- **TypeScript** for type safety
- **CORS** and security middleware

## Quick Start

### Prerequisites
- Node.js 16+
- PostgreSQL 12+
- npm or yarn

### Database Setup
1. Create PostgreSQL database:
   ```sql
   CREATE DATABASE safety_dashboard;
   ```

2. Run the schema:
   ```bash
   psql -d safety_dashboard -f backend/database/schema.sql
   ```

3. Update database credentials in `backend/.env`

### Backend Setup
```bash
cd backend
npm install
npm run build
npm run dev
```

### Frontend Setup
```bash
# From project root
npm install
npm start
```

Visit `http://localhost:3000` to view the dashboard.

## Available Scripts

### `npm start`
Runs the app in development mode at [http://localhost:3000](http://localhost:3000)

### `npm run build`
Builds the app for production to the `build` folder

### `npm test`
Launches the test runner in interactive watch mode

## Project Structure

```
safety-dashboard/
├── src/
│   ├── components/
│   │   ├── ui/              # Shadcn/ui components
│   │   ├── charts/          # Chart components
│   │   ├── dashboard/       # Dashboard sections
│   │   └── layout/          # Layout components
│   ├── hooks/               # Custom React hooks
│   ├── lib/                 # Utility functions
│   ├── types/               # TypeScript types
│   └── data/               # Mock data
├── backend/
│   ├── src/
│   │   ├── controllers/     # API controllers
│   │   ├── routes/          # API routes
│   │   └── database/        # Database connection
│   └── database/
│       └── schema.sql       # Database schema
└── public/                  # Static assets
```

## API Endpoints

| Endpoint | Method | Description |
|----------|--------|-------------|
| `/api/dashboard/sites` | GET | Get all sites |
| `/api/dashboard/kpi-metrics` | GET | Get KPI metrics |
| `/api/dashboard/training` | GET | Get training data |
| `/api/dashboard/compliance` | GET | Get compliance data |
| `/api/dashboard/emergency-audits` | GET | Get emergency audits data |
| `/api/dashboard/incidents` | GET | Get incidents data |

## Color Scheme

- **Primary (Safety)**: `#10b981` (Green-500)
- **Secondary (Compliance)**: `#3b82f6` (Blue-500)
- **Warning**: `#f59e0b` (Amber-500)
- **Danger**: `#ef4444` (Red-500)
- **Background**: White with gray accents

## License

This project is licensed under the ISC License.
