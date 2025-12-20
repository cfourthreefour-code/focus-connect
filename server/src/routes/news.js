const express = require('express');
const router = express.Router();
const db = require('../services/database');

/**
 * GET /api/news
 * Retrieve news items with optional filtering
 * 
 * Query Parameters:
 *   - category: Filter by category (general, announcements, regional, policy, volunteer)
 *   - location: Filter by location (dublin, cork, limerick, galway, all)
 *   - limit: Limit number of results (default: 50)
 * 
 * Results are ordered by:
 *   1. is_pinned (pinned items first)
 *   2. created_at (newest first)
 */
router.get('/', (req, res) => {
  try {
    const { category, location, limit } = req.query;
    
    // Build dynamic SQL query based on filters
    let sql = 'SELECT * FROM news WHERE 1=1';
    const params = [];
    
    // Filter by category if provided
    if (category && category !== 'all') {
      sql += ' AND category = ?';
      params.push(category);
    }
    
    // Filter by location if provided
    // Include items with 'all' location as they apply to everyone
    if (location && location !== 'all') {
      sql += ' AND (location = ? OR location = "all")';
      params.push(location);
    }
    
    // Order by pinned status first, then by date (newest first)
    sql += ' ORDER BY is_pinned DESC, created_at DESC';
    
    // Apply limit (default 50, max 100)
    const resultLimit = Math.min(parseInt(limit) || 50, 100);
    sql += ' LIMIT ?';
    params.push(resultLimit);
    
    // Execute query
    const stmt = db.prepare(sql);
    const news = stmt.all(...params);
    
    // Return results
    res.json({
      success: true,
      count: news.length,
      data: news
    });
    
  } catch (error) {
    console.error('Error fetching news:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to retrieve news items'
    });
  }
});

/**
 * GET /api/news/:id
 * Retrieve a single news item by ID
 */
router.get('/:id', (req, res) => {
  try {
    const { id } = req.params;
    
    const stmt = db.prepare('SELECT * FROM news WHERE id = ?');
    const newsItem = stmt.get(id);
    
    if (!newsItem) {
      return res.status(404).json({
        success: false,
        error: 'News item not found'
      });
    }
    
    res.json({
      success: true,
      data: newsItem
    });
    
  } catch (error) {
    console.error('Error fetching news item:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to retrieve news item'
    });
  }
});

module.exports = router;