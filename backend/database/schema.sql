-- Safety Dashboard Database Schema

-- Create database (run this separately)
-- CREATE DATABASE safety_dashboard;

-- Sites/Departments table
CREATE TABLE sites (
    id SERIAL PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    location VARCHAR(200),
    created_at TIMESTAMP DEFAULT NOW()
);

-- KPI Metrics table
CREATE TABLE kpi_metrics (
    id SERIAL PRIMARY KEY,
    site_id INTEGER REFERENCES sites(id),
    date DATE NOT NULL,
    man_days INTEGER DEFAULT 0,
    safe_work_hours INTEGER DEFAULT 0,
    lost_time_injuries INTEGER DEFAULT 0,
    near_miss_reports INTEGER DEFAULT 0,
    created_at TIMESTAMP DEFAULT NOW()
);

-- Training data
CREATE TABLE training_data (
    id SERIAL PRIMARY KEY,
    site_id INTEGER REFERENCES sites(id),
    date DATE NOT NULL,
    safety_induction_completed INTEGER DEFAULT 0,
    safety_induction_target INTEGER DEFAULT 100,
    toolbox_talks INTEGER DEFAULT 0,
    job_specific_training INTEGER DEFAULT 0,
    training_target INTEGER DEFAULT 50,
    training_achieved INTEGER DEFAULT 0,
    created_at TIMESTAMP DEFAULT NOW()
);

-- Compliance data
CREATE TABLE compliance_data (
    id SERIAL PRIMARY KEY,
    site_id INTEGER REFERENCES sites(id),
    date DATE NOT NULL,
    formal_safety_inspections INTEGER DEFAULT 0,
    non_compliances_raised INTEGER DEFAULT 0,
    non_compliances_closed INTEGER DEFAULT 0,
    safety_observations_raised INTEGER DEFAULT 0,
    safety_observations_closed INTEGER DEFAULT 0,
    created_at TIMESTAMP DEFAULT NOW()
);

-- Emergency and Audits
CREATE TABLE emergency_audits (
    id SERIAL PRIMARY KEY,
    site_id INTEGER REFERENCES sites(id),
    date DATE NOT NULL,
    mock_drills_conducted INTEGER DEFAULT 0,
    internal_audits_completed INTEGER DEFAULT 0,
    swms_count INTEGER DEFAULT 0, -- Safe Work Method Statements
    created_at TIMESTAMP DEFAULT NOW()
);

-- Incidents data
CREATE TABLE incidents_data (
    id SERIAL PRIMARY KEY,
    site_id INTEGER REFERENCES sites(id),
    date DATE NOT NULL,
    near_miss_reports INTEGER DEFAULT 0,
    first_aid_injuries INTEGER DEFAULT 0,
    medical_treatment_injuries INTEGER DEFAULT 0,
    lost_time_injuries INTEGER DEFAULT 0,
    created_at TIMESTAMP DEFAULT NOW()
);

-- Insert sample sites
INSERT INTO sites (name, location) VALUES
('Main Office', 'Sydney, NSW'),
('Construction Site A', 'Melbourne, VIC'),
('Manufacturing Plant', 'Brisbane, QLD'),
('Warehouse B', 'Perth, WA');

-- Insert sample data for current month
INSERT INTO kpi_metrics (site_id, date, man_days, safe_work_hours, lost_time_injuries, near_miss_reports) VALUES
(1, CURRENT_DATE - INTERVAL '30 days', 1250, 10000, 0, 15),
(1, CURRENT_DATE - INTERVAL '29 days', 1255, 10040, 0, 12),
(1, CURRENT_DATE - INTERVAL '28 days', 1260, 10080, 1, 18),
(2, CURRENT_DATE - INTERVAL '30 days', 800, 6400, 0, 8),
(2, CURRENT_DATE - INTERVAL '29 days', 805, 6440, 0, 10),
(2, CURRENT_DATE - INTERVAL '28 days', 810, 6480, 0, 7);

-- Insert training data
INSERT INTO training_data (site_id, date, safety_induction_completed, safety_induction_target, toolbox_talks, job_specific_training, training_target, training_achieved) VALUES
(1, CURRENT_DATE - INTERVAL '7 days', 85, 100, 25, 18, 50, 43),
(2, CURRENT_DATE - INTERVAL '7 days', 92, 100, 30, 22, 50, 52),
(3, CURRENT_DATE - INTERVAL '7 days', 78, 100, 20, 15, 50, 35);

-- Insert compliance data
INSERT INTO compliance_data (site_id, date, formal_safety_inspections, non_compliances_raised, non_compliances_closed, safety_observations_raised, safety_observations_closed) VALUES
(1, CURRENT_DATE - INTERVAL '7 days', 12, 8, 6, 25, 23),
(2, CURRENT_DATE - INTERVAL '7 days', 10, 5, 5, 18, 16),
(3, CURRENT_DATE - INTERVAL '7 days', 8, 3, 2, 12, 11);

-- Insert emergency and audits data
INSERT INTO emergency_audits (site_id, date, mock_drills_conducted, internal_audits_completed, swms_count) VALUES
(1, CURRENT_DATE - INTERVAL '7 days', 2, 1, 45),
(2, CURRENT_DATE - INTERVAL '7 days', 1, 1, 38),
(3, CURRENT_DATE - INTERVAL '7 days', 1, 0, 32);

-- Insert incidents data
INSERT INTO incidents_data (site_id, date, near_miss_reports, first_aid_injuries, medical_treatment_injuries, lost_time_injuries) VALUES
(1, CURRENT_DATE - INTERVAL '30 days', 15, 3, 1, 0),
(1, CURRENT_DATE - INTERVAL '29 days', 12, 2, 0, 0),
(1, CURRENT_DATE - INTERVAL '28 days', 18, 4, 2, 1),
(2, CURRENT_DATE - INTERVAL '30 days', 8, 1, 0, 0),
(2, CURRENT_DATE - INTERVAL '29 days', 10, 2, 1, 0),
(2, CURRENT_DATE - INTERVAL '28 days', 7, 1, 0, 0);