-- Sample data for Safety Statistics Dashboard

-- Insert sample employees
INSERT INTO employees (employee_id, name, site_id, position, start_date) VALUES 
('EMP001', 'John Smith', 1, 'Safety Officer', '2023-01-15'),
('EMP002', 'Sarah Johnson', 1, 'Project Manager', '2023-02-01'),
('EMP003', 'Mike Wilson', 2, 'Construction Worker', '2023-03-10'),
('EMP004', 'Lisa Brown', 2, 'Site Supervisor', '2023-01-20'),
('EMP005', 'David Lee', 3, 'Machine Operator', '2023-04-05'),
('EMP006', 'Emma Davis', 3, 'Quality Inspector', '2023-02-15'),
('EMP007', 'Tom Anderson', 4, 'Warehouse Manager', '2023-01-10'),
('EMP008', 'Anna Garcia', 4, 'Forklift Operator', '2023-03-20');

-- Insert KPI statistics for last 12 months
INSERT INTO kpi_statistics (site_id, date, man_days, safe_work_hours, lost_time_injuries, near_miss_reports) VALUES
-- Site 1 - Main Office (last 12 months)
(1, '2024-01-01', 220, 1760, 0, 2),
(1, '2024-02-01', 200, 1600, 0, 1),
(1, '2024-03-01', 230, 1840, 0, 3),
(1, '2024-04-01', 210, 1680, 1, 2),
(1, '2024-05-01', 225, 1800, 0, 1),
(1, '2024-06-01', 215, 1720, 0, 4),
(1, '2024-07-01', 240, 1920, 0, 2),
(1, '2024-08-01', 235, 1880, 0, 3),
(1, '2024-09-01', 220, 1760, 0, 1),
(1, '2024-10-01', 225, 1800, 0, 2),
(1, '2024-11-01', 210, 1680, 0, 1),
(1, '2024-12-01', 195, 1560, 0, 2),

-- Site 2 - Construction Site A
(2, '2024-01-01', 450, 3600, 1, 5),
(2, '2024-02-01', 420, 3360, 0, 3),
(2, '2024-03-01', 480, 3840, 2, 7),
(2, '2024-04-01', 460, 3680, 1, 4),
(2, '2024-05-01', 470, 3760, 0, 6),
(2, '2024-06-01', 440, 3520, 1, 5),
(2, '2024-07-01', 490, 3920, 0, 8),
(2, '2024-08-01', 485, 3880, 1, 6),
(2, '2024-09-01', 455, 3640, 0, 4),
(2, '2024-10-01', 465, 3720, 0, 5),
(2, '2024-11-01', 440, 3520, 1, 3),
(2, '2024-12-01', 425, 3400, 0, 4),

-- Site 3 - Manufacturing Plant
(3, '2024-01-01', 350, 2800, 0, 3),
(3, '2024-02-01', 330, 2640, 1, 2),
(3, '2024-03-01', 360, 2880, 0, 4),
(3, '2024-04-01', 340, 2720, 0, 3),
(3, '2024-05-01', 355, 2840, 1, 5),
(3, '2024-06-01', 345, 2760, 0, 2),
(3, '2024-07-01', 370, 2960, 0, 6),
(3, '2024-08-01', 365, 2920, 0, 4),
(3, '2024-09-01', 350, 2800, 1, 3),
(3, '2024-10-01', 355, 2840, 0, 2),
(3, '2024-11-01', 340, 2720, 0, 1),
(3, '2024-12-01', 325, 2600, 0, 2);

-- Insert training records
INSERT INTO training_records (site_id, employee_id, training_type, completion_date, target_date, status) VALUES
(1, 1, 'safety_induction', '2024-01-15', '2024-01-15', 'completed'),
(1, 2, 'safety_induction', '2024-02-01', '2024-02-01', 'completed'),
(1, 1, 'toolbox_talk', '2024-01-20', '2024-01-20', 'completed'),
(1, 2, 'toolbox_talk', '2024-02-05', '2024-02-05', 'completed'),
(2, 3, 'safety_induction', '2024-03-10', '2024-03-10', 'completed'),
(2, 4, 'safety_induction', '2024-01-20', '2024-01-20', 'completed'),
(2, 3, 'job_specific', '2024-03-15', '2024-03-15', 'completed'),
(2, 4, 'job_specific', '2024-01-25', '2024-01-25', 'completed'),
(3, 5, 'safety_induction', '2024-04-05', '2024-04-05', 'completed'),
(3, 6, 'safety_induction', '2024-02-15', '2024-02-15', 'completed');

-- Insert training targets
INSERT INTO training_targets (site_id, training_type, month, year, target_count, achieved_count) VALUES
(1, 'safety_induction', 1, 2024, 5, 5),
(1, 'toolbox_talk', 1, 2024, 10, 8),
(1, 'job_specific', 1, 2024, 3, 3),
(2, 'safety_induction', 1, 2024, 8, 7),
(2, 'toolbox_talk', 1, 2024, 15, 12),
(2, 'job_specific', 1, 2024, 6, 5),
(3, 'safety_induction', 1, 2024, 6, 6),
(3, 'toolbox_talk', 1, 2024, 12, 10),
(3, 'job_specific', 1, 2024, 4, 4);

-- Insert safety inspections
INSERT INTO safety_inspections (site_id, inspection_date, inspector_name, status, score) VALUES
(1, '2024-01-15', 'John Smith', 'completed', 92.5),
(1, '2024-02-15', 'John Smith', 'completed', 88.0),
(1, '2024-03-15', 'John Smith', 'completed', 95.0),
(2, '2024-01-10', 'Lisa Brown', 'completed', 85.5),
(2, '2024-02-10', 'Lisa Brown', 'completed', 90.0),
(2, '2024-03-10', 'Lisa Brown', 'completed', 87.5),
(3, '2024-01-20', 'Emma Davis', 'completed', 91.0),
(3, '2024-02-20', 'Emma Davis', 'completed', 93.5),
(3, '2024-03-20', 'Emma Davis', 'completed', 89.0);

-- Insert non-compliances
INSERT INTO non_compliances (site_id, raised_date, closed_date, description, severity, status) VALUES
(1, '2024-01-05', '2024-01-10', 'Missing safety signage in corridor', 'medium', 'closed'),
(1, '2024-02-12', '2024-02-18', 'Fire extinguisher inspection overdue', 'high', 'closed'),
(2, '2024-01-08', '2024-01-15', 'Unsafe ladder storage', 'medium', 'closed'),
(2, '2024-02-05', '2024-02-12', 'Missing safety harness', 'high', 'closed'),
(2, '2024-03-10', NULL, 'Blocked emergency exit', 'critical', 'open'),
(3, '2024-01-12', '2024-01-20', 'Machine guard missing', 'high', 'closed'),
(3, '2024-02-25', '2024-03-05', 'Spill not cleaned up', 'medium', 'closed');

-- Insert safety observations
INSERT INTO safety_observations (site_id, observation_date, closed_date, observer_name, description, action_required, status) VALUES
(1, '2024-01-03', '2024-01-05', 'John Smith', 'Good housekeeping in office area', false, 'closed'),
(1, '2024-02-08', '2024-02-10', 'Sarah Johnson', 'Employee wearing proper PPE', false, 'closed'),
(2, '2024-01-12', '2024-01-18', 'Lisa Brown', 'Workers following safety procedures', false, 'closed'),
(2, '2024-02-15', '2024-02-22', 'Mike Wilson', 'Need better lighting in area 3', true, 'closed'),
(3, '2024-01-18', '2024-01-25', 'Emma Davis', 'Machine operating safely', false, 'closed'),
(3, '2024-03-05', NULL, 'David Lee', 'Noise levels seem high', true, 'open');

-- Insert mock drills
INSERT INTO mock_drills (site_id, drill_date, drill_type, participants_count, duration_minutes, success_rating) VALUES
(1, '2024-01-25', 'fire', 15, 8, 4.2),
(1, '2024-02-22', 'evacuation', 15, 12, 4.5),
(2, '2024-01-18', 'fire', 25, 10, 4.0),
(2, '2024-02-28', 'emergency_response', 25, 15, 4.3),
(3, '2024-01-30', 'fire', 20, 9, 4.1),
(3, '2024-03-15', 'evacuation', 20, 11, 4.4);

-- Insert internal audits
INSERT INTO internal_audits (site_id, audit_date, audit_type, auditor_name, findings_count, status, score) VALUES
(1, '2024-01-30', 'Safety Management System', 'External Auditor', 3, 'completed', 88.5),
(1, '2024-02-28', 'Emergency Procedures', 'John Smith', 2, 'completed', 92.0),
(2, '2024-01-25', 'Safety Management System', 'External Auditor', 5, 'completed', 82.0),
(2, '2024-03-05', 'PPE Compliance', 'Lisa Brown', 4, 'completed', 85.5),
(3, '2024-02-10', 'Safety Management System', 'External Auditor', 2, 'completed', 90.0),
(3, '2024-03-12', 'Machine Safety', 'Emma Davis', 3, 'completed', 87.5);

-- Insert SWMS records
INSERT INTO swms_records (site_id, created_date, document_name, activity_type, approved_by, approval_date, status) VALUES
(1, '2024-01-05', 'Office Maintenance SWMS', 'Maintenance', 'John Smith', '2024-01-06', 'active'),
(1, '2024-02-10', 'Cleaning Operations SWMS', 'Cleaning', 'John Smith', '2024-02-11', 'active'),
(2, '2024-01-08', 'Excavation Work SWMS', 'Excavation', 'Lisa Brown', '2024-01-09', 'active'),
(2, '2024-02-15', 'Concrete Pouring SWMS', 'Construction', 'Lisa Brown', '2024-02-16', 'active'),
(2, '2024-03-01', 'Working at Heights SWMS', 'Heights Work', 'Lisa Brown', '2024-03-02', 'active'),
(3, '2024-01-12', 'Machine Operation SWMS', 'Manufacturing', 'Emma Davis', '2024-01-13', 'active'),
(3, '2024-02-20', 'Chemical Handling SWMS', 'Chemical Work', 'Emma Davis', '2024-02-21', 'active');

-- Insert incidents
INSERT INTO incidents (site_id, incident_date, incident_type, employee_id, description, severity, investigation_complete, days_lost) VALUES
(1, '2024-04-15', 'first_aid', 2, 'Minor cut on finger while handling paperwork', 'minor', true, 0),
(2, '2024-03-20', 'lost_time', 3, 'Back injury from lifting heavy materials', 'major', true, 5),
(2, '2024-01-25', 'near_miss', 4, 'Nearly hit by falling tool', 'moderate', true, 0),
(2, '2024-02-18', 'first_aid', 3, 'Bruise from minor fall', 'minor', true, 0),
(3, '2024-05-10', 'medical_treatment', 5, 'Finger caught in machinery', 'moderate', true, 1),
(3, '2024-01-28', 'near_miss', 6, 'Chemical spill nearly caused slip', 'moderate', true, 0),
(3, '2024-02-14', 'first_aid', 5, 'Minor burn from hot surface', 'minor', true, 0),
(4, '2024-02-22', 'near_miss', 8, 'Forklift nearly hit pedestrian', 'moderate', true, 0);