const express = require('express');
const router = express.Router();
const db = require('../services/database');

// get news with optional filters (category, location, limit)
router.get('/', (req, res) => {
  try {
    const { category, location, limit } = req.query;
    
    // dynamic query building
    let sql = 'SELECT * FROM news WHERE 1=1';
    const params = [];
    
    if (category && category !== 'all') {
      sql += ' AND category = ?';
      params.push(category);
    }
    // include 'all' location items for everyone
    if (location && location !== 'all') {
      sql += ' AND (location = ? OR location = "all")';
      params.push(location);
    }
    
    // pinned first, then newest
    sql += ' ORDER BY is_pinned DESC, created_at DESC';

    const resultLimit = Math.min(parseInt(limit) || 50, 100);
    sql += ' LIMIT ?';
    params.push(resultLimit);
    
    const stmt = db.prepare(sql);
    const news = stmt.all(...params);
    
    res.json({ success: true, count: news.length, data: news });
  } catch (error) {
    console.error('Error fetching news:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to retrieve news items'
    });
  }
});


// get single news item
router.get('/:id', (req, res) => {
  try {
    const { id } = req.params;
    
    const stmt = db.prepare('SELECT * FROM news WHERE id = ?');
    const newsItem = stmt.get(id);
    
    if (!newsItem) {
      return res.status(404).json({ success: false, error: 'News item not found' });
    }

    res.json({ success: true, data: newsItem });
  } catch (error) {
    console.error('Error fetching news item:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to retrieve news item'
    });
  }
});

module.exports = router;
