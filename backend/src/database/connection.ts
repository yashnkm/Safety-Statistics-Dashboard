import { Pool } from 'pg';
import dotenv from 'dotenv';

dotenv.config();

const pool = new Pool({
  host: process.env.DB_HOST,
  port: parseInt(process.env.DB_PORT || '5432'),
  database: process.env.DB_NAME,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
});

export const initializeDatabase = async () => {
  try {
    const client = await pool.connect();

    // Drop existing table and recreate with correct structure
    await client.query(`DROP TABLE IF EXISTS safety_metrics`);

    await client.query(`
      CREATE TABLE safety_metrics (
        id SERIAL PRIMARY KEY,
        month VARCHAR(50) NOT NULL,
        year INTEGER NOT NULL,
        site_id VARCHAR(100) DEFAULT 'main',
        fatality_target INTEGER DEFAULT 0,
        fatality_actual INTEGER DEFAULT 0,
        lti_target INTEGER DEFAULT 0,
        lti_actual INTEGER DEFAULT 0,
        property_damage_target INTEGER DEFAULT 0,
        property_damage_actual INTEGER DEFAULT 0,
        penalty_memo_target INTEGER DEFAULT 0,
        penalty_memo_actual INTEGER DEFAULT 0,
        ehs_training_target INTEGER DEFAULT 0,
        ehs_training_actual INTEGER DEFAULT 0,
        inspection_target INTEGER DEFAULT 0,
        inspection_actual INTEGER DEFAULT 0,
        mock_drill_target INTEGER DEFAULT 0,
        mock_drill_actual INTEGER DEFAULT 0,
        walkthrough_target INTEGER DEFAULT 0,
        walkthrough_actual INTEGER DEFAULT 0,
        hse_committee_meeting_target INTEGER DEFAULT 0,
        hse_committee_meeting_actual INTEGER DEFAULT 0,
        hse_induction_target INTEGER DEFAULT 0,
        hse_induction_actual INTEGER DEFAULT 0,
        work_permit_target INTEGER DEFAULT 0,
        work_permit_actual INTEGER DEFAULT 0,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        UNIQUE(month, year, site_id)
      )
    `);

    await client.query(`
      INSERT INTO safety_metrics (
        month, year, site_id,
        fatality_target, fatality_actual,
        lti_target, lti_actual,
        property_damage_target, property_damage_actual,
        penalty_memo_target, penalty_memo_actual,
        ehs_training_target, ehs_training_actual,
        inspection_target, inspection_actual,
        mock_drill_target, mock_drill_actual,
        walkthrough_target, walkthrough_actual,
        hse_committee_meeting_target, hse_committee_meeting_actual,
        hse_induction_target, hse_induction_actual,
        work_permit_target, work_permit_actual
      ) VALUES
        ('October', 2024, 'main', 0, 0, 0, 1, 0, 1, 0, 0, 10, 10, 100, 93, 10, 9, 1, 0, 2, 1, 1, 1, 100, 54),
        ('September', 2024, 'main', 0, 0, 0, 1, 0, 0, 0, 0, 10, 9, 100, 90, 10, 8, 1, 1, 2, 2, 1, 1, 100, 85),
        ('August', 2024, 'main', 0, 1, 0, 3, 0, 2, 0, 2, 10, 8, 100, 80, 10, 7, 1, 0, 2, 1, 1, 0, 100, 70),
        ('July', 2024, 'main', 0, 0, 0, 2, 0, 1, 0, 1, 10, 7, 100, 75, 10, 8, 1, 1, 2, 2, 1, 1, 100, 80),
        ('June', 2024, 'main', 0, 0, 0, 1, 0, 1, 0, 0, 10, 4, 100, 35, 10, 5, 1, 0, 2, 1, 1, 0, 100, 40),
        ('May', 2024, 'main', 0, 0, 0, 0, 0, 0, 0, 0, 10, 8, 100, 75, 10, 9, 1, 1, 2, 2, 1, 1, 100, 85),
        ('April', 2024, 'main', 0, 0, 0, 0, 0, 0, 0, 0, 10, 5, 100, 45, 10, 6, 1, 0, 2, 1, 1, 1, 100, 50),
        ('March', 2024, 'main', 0, 0, 0, 1, 0, 0, 0, 0, 10, 10, 100, 65, 10, 10, 1, 1, 2, 2, 1, 0, 100, 60),
        ('February', 2024, 'main', 0, 0, 0, 0, 0, 1, 0, 1, 10, 9, 100, 64, 10, 8, 1, 0, 2, 2, 1, 0, 100, 95),
        ('January', 2024, 'main', 0, 0, 0, 0, 0, 0, 0, 0, 10, 8, 100, 99, 10, 9, 1, 0, 2, 1, 1, 1, 100, 60)
      ON CONFLICT (month, year, site_id) DO NOTHING
    `);

    client.release();
    console.log('Database initialized successfully');
  } catch (error) {
    console.error('Error initializing database:', error);
    throw error;
  }
};

export default pool;