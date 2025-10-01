import { Request, Response } from 'express';
import pool from '../database/connection';

const validateMonth = (month: string): string | null => {
  const monthNames = [
    'January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December'
  ];

  // If it's a valid month name, return it
  const foundMonth = monthNames.find(name =>
    name.toLowerCase() === month.toLowerCase()
  );

  return foundMonth || null;
};

export const getMetrics = async (req: Request, res: Response) => {
  try {
    const { siteId, month, year } = req.query;

    let query = `
      SELECT * FROM safety_metrics
      WHERE 1=1
    `;

    const params: any[] = [];
    let paramCount = 1;

    if (siteId) {
      query += ` AND site_id = $${paramCount}`;
      params.push(siteId);
      paramCount++;
    }

    if (month) {
      const validMonth = validateMonth(month as string);
      if (validMonth !== null) {
        query += ` AND month = $${paramCount}`;
        params.push(validMonth);
        paramCount++;
      }
    }

    if (year && !isNaN(parseInt(year as string))) {
      query += ` AND year = $${paramCount}`;
      params.push(parseInt(year as string));
      paramCount++;
    }

    query += ` ORDER BY year DESC, month DESC`;

    const result = await pool.query(query, params);
    res.json(result.rows);
  } catch (error) {
    console.error('Error fetching safety metrics:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};

export const getTrends = async (req: Request, res: Response) => {
  try {
    const { siteId, startYear, endYear } = req.query;

    let query = `
      SELECT
        month,
        year,
        site_id,
        fatality_actual,
        lti_actual,
        property_damage_actual,
        penalty_memo_actual,
        ehs_training_actual,
        inspection_actual,
        mock_drill_actual,
        walkthrough_actual,
        hse_committee_meeting_actual,
        hse_induction_actual,
        work_permit_actual
      FROM safety_metrics
      WHERE 1=1
    `;

    const params: any[] = [];
    let paramCount = 1;

    if (siteId) {
      query += ` AND site_id = $${paramCount}`;
      params.push(siteId);
      paramCount++;
    }

    if (startYear && !isNaN(parseInt(startYear as string))) {
      query += ` AND year >= $${paramCount}`;
      params.push(parseInt(startYear as string));
      paramCount++;
    }

    if (endYear && !isNaN(parseInt(endYear as string))) {
      query += ` AND year <= $${paramCount}`;
      params.push(parseInt(endYear as string));
      paramCount++;
    }

    query += ` ORDER BY year ASC, month ASC`;

    const result = await pool.query(query, params);
    res.json(result.rows);
  } catch (error) {
    console.error('Error fetching trends data:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};

export const getCompliance = async (req: Request, res: Response) => {
  try {
    const { siteId, month, year } = req.query;

    let query = `
      SELECT
        month,
        year,
        site_id,
        ehs_training_target,
        ehs_training_actual,
        inspection_target,
        inspection_actual,
        mock_drill_target,
        mock_drill_actual,
        walkthrough_target,
        walkthrough_actual,
        hse_committee_meeting_target,
        hse_committee_meeting_actual,
        hse_induction_target,
        hse_induction_actual,
        work_permit_target,
        work_permit_actual
      FROM safety_metrics
      WHERE 1=1
    `;

    const params: any[] = [];
    let paramCount = 1;

    if (siteId) {
      query += ` AND site_id = $${paramCount}`;
      params.push(siteId);
      paramCount++;
    }

    if (month) {
      const validMonth = validateMonth(month as string);
      if (validMonth !== null) {
        query += ` AND month = $${paramCount}`;
        params.push(validMonth);
        paramCount++;
      }
    }

    if (year && !isNaN(parseInt(year as string))) {
      query += ` AND year = $${paramCount}`;
      params.push(parseInt(year as string));
      paramCount++;
    }

    query += ` ORDER BY year DESC, month DESC`;

    const result = await pool.query(query, params);
    res.json(result.rows);
  } catch (error) {
    console.error('Error fetching compliance data:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};

export const getIncidents = async (req: Request, res: Response) => {
  try {
    const { siteId, month, year } = req.query;

    let query = `
      SELECT
        month,
        year,
        site_id,
        fatality_target,
        fatality_actual,
        lti_target,
        lti_actual,
        property_damage_target,
        property_damage_actual,
        penalty_memo_target,
        penalty_memo_actual
      FROM safety_metrics
      WHERE 1=1
    `;

    const params: any[] = [];
    let paramCount = 1;

    if (siteId) {
      query += ` AND site_id = $${paramCount}`;
      params.push(siteId);
      paramCount++;
    }

    if (month) {
      const validMonth = validateMonth(month as string);
      if (validMonth !== null) {
        query += ` AND month = $${paramCount}`;
        params.push(validMonth);
        paramCount++;
      }
    }

    if (year && !isNaN(parseInt(year as string))) {
      query += ` AND year = $${paramCount}`;
      params.push(parseInt(year as string));
      paramCount++;
    }

    query += ` ORDER BY year DESC, month DESC`;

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