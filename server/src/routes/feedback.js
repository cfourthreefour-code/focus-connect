const express = require('express');
const router = express.Router();
const db = require('../services/database');


// submit feedback - anonymous flag nulls the user id
router.post('/', (req, res) => {
  const { category, subject, message, isAnonymous } = req.body;

  // validation
  if (!category || !subject || !message) {
    return res.status(400).json({
      success: false,
      error: 'Category, subject, and message are required'
    });
  }
  if (subject.length < 5 || subject.length > 100) {
    return res.status(400).json({
      success: false,
      error: 'Subject must be between 5 and 100 characters'
    });
  }

  if (message.length < 20 || message.length > 2000) {
    return res.status(400).json({
      success: false,
      error: 'Message must be between 20 and 2000 characters'
    });
  }

  try {
    // if anonymous, no identifier stored at all - privacy by design
    const submittedBy = isAnonymous ? null : 'Staff Member';

    const stmt = db.prepare(`
      INSERT INTO feedback (category, subject, message, submitted_by, is_anonymous)
      VALUES (?, ?, ?, ?, ?)
    `);

    const result = stmt.run(
      category,
      subject,
      message,
      submittedBy,
      isAnonymous ? 1 : 0
    );

    res.status(201).json({
      success: true,
      id: result.lastInsertRowid,
      message: 'Thank you for your feedback'
    });
  } catch (error) {
    console.error('Database error:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to save feedback'
    });
  }
});

// get all feedback (for admin)
router.get('/', (req, res) => {
  try {
    const stmt = db.prepare(`
      SELECT * FROM feedback 
      ORDER BY created_at DESC
    `);
    const feedback = stmt.all();

    res.json({ success: true, count: feedback.length, data: feedback });
  } catch (error) {
    console.error('Error fetching feedback:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to retrieve feedback'
    });
  }
});

module.exports = router;
