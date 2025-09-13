-- Safety Statistics Dashboard Database Schema

-- Create database (run this separately)
-- CREATE DATABASE safety_dashboard;

-- Connect to the database and run the rest of the script

-- Sites/Departments table
CREATE TABLE sites (
    id SERIAL PRIMARY KEY,
    name VARCHAR(255) NOT NULL UNIQUE,
    location VARCHAR(255),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Employees table
CREATE TABLE employees (
    id SERIAL PRIMARY KEY,
    employee_id VARCHAR(50) UNIQUE NOT NULL,
    name VARCHAR(255) NOT NULL,
    site_id INTEGER REFERENCES sites(id),
    position VARCHAR(255),
    start_date DATE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- KPI Statistics table
CREATE TABLE kpi_statistics (
    id SERIAL PRIMARY KEY,
    site_id INTEGER REFERENCES sites(id),
    date DATE NOT NULL,
    man_days INTEGER DEFAULT 0,
    safe_work_hours DECIMAL(10,2) DEFAULT 0,
    lost_time_injuries INTEGER DEFAULT 0,
    near_miss_reports INTEGER DEFAULT 0,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Training records
CREATE TABLE training_records (
    id SERIAL PRIMARY KEY,
    site_id INTEGER REFERENCES sites(id),
    employee_id INTEGER REFERENCES employees(id),
    training_type VARCHAR(255) NOT NULL, -- 'safety_induction', 'toolbox_talk', 'job_specific'
    completion_date DATE,
    target_date DATE,
    status VARCHAR(50) DEFAULT 'pending', -- 'pending', 'completed', 'overdue'
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Training targets
CREATE TABLE training_targets (
    id SERIAL PRIMARY KEY,
    site_id INTEGER REFERENCES sites(id),
    training_type VARCHAR(255) NOT NULL,
    month INTEGER NOT NULL, -- 1-12
    year INTEGER NOT NULL,
    target_count INTEGER NOT NULL,
    achieved_count INTEGER DEFAULT 0,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Safety inspections
CREATE TABLE safety_inspections (
    id SERIAL PRIMARY KEY,
    site_id INTEGER REFERENCES sites(id),
    inspection_date DATE NOT NULL,
    inspector_name VARCHAR(255),
    status VARCHAR(50) DEFAULT 'pending', -- 'pending', 'completed', 'overdue'
    score DECIMAL(5,2), -- inspection score out of 100
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Non-compliances
CREATE TABLE non_compliances (
    id SERIAL PRIMARY KEY,
    site_id INTEGER REFERENCES sites(id),
    raised_date DATE NOT NULL,
    closed_date DATE,
    description TEXT,
    severity VARCHAR(50), -- 'low', 'medium', 'high', 'critical'
    status VARCHAR(50) DEFAULT 'open', -- 'open', 'closed'
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Safety observations
CREATE TABLE safety_observations (
    id SERIAL PRIMARY KEY,
    site_id INTEGER REFERENCES sites(id),
    observation_date DATE NOT NULL,
    closed_date DATE,
    observer_name VARCHAR(255),
    description TEXT,
    action_required BOOLEAN DEFAULT false,
    status VARCHAR(50) DEFAULT 'open', -- 'open', 'closed'
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Mock drills
CREATE TABLE mock_drills (
    id SERIAL PRIMARY KEY,
    site_id INTEGER REFERENCES sites(id),
    drill_date DATE NOT NULL,
    drill_type VARCHAR(255), -- 'fire', 'evacuation', 'emergency_response'
    participants_count INTEGER,
    duration_minutes INTEGER,
    success_rating DECIMAL(3,2), -- rating out of 5
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Internal audits
CREATE TABLE internal_audits (
    id SERIAL PRIMARY KEY,
    site_id INTEGER REFERENCES sites(id),
    audit_date DATE NOT NULL,
    audit_type VARCHAR(255),
    auditor_name VARCHAR(255),
    findings_count INTEGER DEFAULT 0,
    status VARCHAR(50) DEFAULT 'completed',
    score DECIMAL(5,2), -- audit score out of 100
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Safe Work Method Statements
CREATE TABLE swms_records (
    id SERIAL PRIMARY KEY,
    site_id INTEGER REFERENCES sites(id),
    created_date DATE NOT NULL,
    document_name VARCHAR(255),
    activity_type VARCHAR(255),
    approved_by VARCHAR(255),
    approval_date DATE,
    status VARCHAR(50) DEFAULT 'active', -- 'active', 'inactive', 'under_review'
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Incidents table
CREATE TABLE incidents (
    id SERIAL PRIMARY KEY,
    site_id INTEGER REFERENCES sites(id),
    incident_date DATE NOT NULL,
    incident_type VARCHAR(255), -- 'near_miss', 'first_aid', 'medical_treatment', 'lost_time'
    employee_id INTEGER REFERENCES employees(id),
    description TEXT,
    severity VARCHAR(50), -- 'minor', 'moderate', 'major', 'critical'
    investigation_complete BOOLEAN DEFAULT false,
    days_lost INTEGER DEFAULT 0, -- for lost time injuries
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Insert sample sites
INSERT INTO sites (name, location) VALUES 
('Main Office', 'Downtown'),
('Construction Site A', 'North District'),
('Manufacturing Plant', 'Industrial Zone'),
('Warehouse B', 'South District');

-- Create indexes for better performance
CREATE INDEX idx_kpi_statistics_date ON kpi_statistics(date);
CREATE INDEX idx_kpi_statistics_site ON kpi_statistics(site_id);
CREATE INDEX idx_incidents_date ON incidents(incident_date);
CREATE INDEX idx_incidents_type ON incidents(incident_type);
CREATE INDEX idx_training_records_site ON training_records(site_id);
CREATE INDEX idx_safety_inspections_date ON safety_inspections(inspection_date);