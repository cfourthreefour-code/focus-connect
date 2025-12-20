const express = require('express');
const router = express.Router();
const db = require('../services/database');

// get all honours, newest first
router.get('/', (req, res) => {
  try {
    const stmt = db.prepare('SELECT * FROM honours ORDER BY date DESC');
    const allHonours = stmt.all();
    
    res.json({
      success: true,
      count: allHonours.length,
      data: allHonours
    });
  } catch (err) {
    console.error('error fetching honours:', err);
    res.status(500).json({ success: false, error: 'Failed to get honours' });
  }
});

// post a new honour
router.post('/', (req, res) => {
  const { senderName, receiverName, valueTag, message } = req.body;
  
  // check required fields
  if (!receiverName || !valueTag || !message) {
    return res.status(400).json({ 
      success: false, 
      error: 'Receiver, value, and message are required' 
    });
  }
  
  // anonymous if no sender provided
  const sender = senderName || 'A colleague';
  
  try {
    const stmt = db.prepare(`
      INSERT INTO honours (senderName, receiverName, valueTag, message)
      VALUES (?, ?, ?, ?)
    `);
    
    const result = stmt.run(sender, receiverName, valueTag, message);
    
    res.status(201).json({
      success: true,
      id: result.lastInsertRowid,
      message: 'Recognition sent!'
    });
  } catch (err) {
    console.error('error saving honour:', err);
    res.status(500).json({ success: false, error: 'Failed to save recognition' });
  }
});

module.exports = router;