import { Request, Response } from 'express';
import pool from '../database/connection';

export const getKPIMetrics = async (req: Request, res: Response) => {
  try {
    const { siteId, startDate, endDate } = req.query;

    let query = `
      SELECT
        DATE(date) as date,
        SUM(man_days) as man_days,
        SUM(safe_work_hours) as safe_work_hours,
        SUM(lost_time_injuries) as lost_time_injuries,
        SUM(near_miss_reports) as near_miss_reports
      FROM kpi_metrics
      WHERE 1=1
    `;

    const params: any[] = [];
    let paramCount = 1;

    if (siteId) {
      query += ` AND site_id = $${paramCount}`;
      params.push(siteId);
      paramCount++;
    }

    if (startDate) {
      query += ` AND date >= $${paramCount}`;
      params.push(startDate);
      paramCount++;
    }

    if (endDate) {
      query += ` AND date <= $${paramCount}`;
      params.push(endDate);
      paramCount++;
    }

    query += ` GROUP BY DATE(date) ORDER BY date DESC LIMIT 30`;

    const result = await pool.query(query, params);
    res.json(result.rows);
  } catch (error) {
    console.error('Error fetching KPI metrics:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};

export const getTrainingData = async (req: Request, res: Response) => {
  try {
    const { siteId, startDate, endDate } = req.query;

    let query = `
      SELECT
        t.*,
        s.name as site_name
      FROM training_data t
      JOIN sites s ON t.site_id = s.id
      WHERE 1=1
    `;

    const params: any[] = [];
    let paramCount = 1;

    if (siteId) {
      query += ` AND t.site_id = $${paramCount}`;
      params.push(siteId);
      paramCount++;
    }

    if (startDate) {
      query += ` AND t.date >= $${paramCount}`;
      params.push(startDate);
      paramCount++;
    }

    if (endDate) {
      query += ` AND t.date <= $${paramCount}`;
      params.push(endDate);
      paramCount++;
    }

    query += ` ORDER BY t.date DESC`;

    const result = await pool.query(query, params);
    res.json(result.rows);
  } catch (error) {
    console.error('Error fetching training data:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};

export const getComplianceData = async (req: Request, res: Response) => {
  try {
    const { siteId, startDate, endDate } = req.query;

    let query = `
      SELECT
        c.*,
        s.name as site_name
      FROM compliance_data c
      JOIN sites s ON c.site_id = s.id
      WHERE 1=1
    `;

    const params: any[] = [];
    let paramCount = 1;

    if (siteId) {
      query += ` AND c.site_id = $${paramCount}`;
      params.push(siteId);
      paramCount++;
    }

    if (startDate) {
      query += ` AND c.date >= $${paramCount}`;
      params.push(startDate);
      paramCount++;
    }

    if (endDate) {
      query += ` AND c.date <= $${paramCount}`;
      params.push(endDate);
      paramCount++;
    }

    query += ` ORDER BY c.date DESC`;

    const result = await pool.query(query, params);
    res.json(result.rows);
  } catch (error) {
    console.error('Error fetching compliance data:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};

export const getEmergencyAudits = async (req: Request, res: Response) => {
  try {
    const { siteId, startDate, endDate } = req.query;

    let query = `
      SELECT
        e.*,
        s.name as site_name
      FROM emergency_audits e
      JOIN sites s ON e.site_id = s.id
      WHERE 1=1
    `;

    const params: any[] = [];
    let paramCount = 1;

    if (siteId) {
      query += ` AND e.site_id = $${paramCount}`;
      params.push(siteId);
      paramCount++;
    }

    if (startDate) {
      query += ` AND e.date >= $${paramCount}`;
      params.push(startDate);
      paramCount++;
    }

    if (endDate) {
      query += ` AND e.date <= $${paramCount}`;
      params.push(endDate);
      paramCount++;
    }

    query += ` ORDER BY e.date DESC`;

    const result = await pool.query(query, params);
    res.json(result.rows);
  } catch (error) {
    console.error('Error fetching emergency audits data:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};

export const getIncidentsData = async (req: Request, res: Response) => {
  try {
    const { siteId, startDate, endDate } = req.query;

    let query = `
      SELECT
        i.*,
        s.name as site_name
      FROM incidents_data i
      JOIN sites s ON i.site_id = s.id
      WHERE 1=1
    `;

    const params: any[] = [];
    let paramCount = 1;

    if (siteId) {
      query += ` AND i.site_id = $${paramCount}`;
      params.push(siteId);
      paramCount++;
    }

    if (startDate) {
      query += ` AND i.date >= $${paramCount}`;
      params.push(startDate);
      paramCount++;
    }

    if (endDate) {
      query += ` AND i.date <= $${paramCount}`;
      params.push(endDate);
      paramCount++;
    }

    query += ` ORDER BY i.date DESC`;

    const result = await pool.query(query, params);
    res.json(result.rows);
  } catch (error) {
    console.error('Error fetching incidents data:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};

export const getSites = async (req: Request, res: Response) => {
  try {
    const result = await pool.query('SELECT * FROM sites ORDER BY name');
    res.json(result.rows);
  } catch (error) {
    console.error('Error fetching sites:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};