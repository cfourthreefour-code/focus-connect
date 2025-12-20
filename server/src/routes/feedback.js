const express = require('express');
const router = express.Router();
const db = require('../services/database');

/**
 * POST /api/feedback
 * Submit new feedback (anonymous or identified)
 * 
 * Body: {
 *   category: string (required),
 *   subject: string (required, 5-100 chars),
 *   message: string (required, 20-2000 chars),
 *   isAnonymous: boolean (required)
 * }
 */
router.post('/', (req, res) => {
  const { category, subject, message, isAnonymous } = req.body;

  // Validation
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
    
    // CLEAN CORE PRINCIPLE: Privacy by Architecture
    // if anonymous, we deliberately DO NOT store any user ID
    // the architecture guarantees privacy, not just policy
    // 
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

/**
 * GET /api/feedback
 * Retrieve all feedback (for admin view - optional feature)
 */
router.get('/', (req, res) => {
  try {
    const stmt = db.prepare(`
      SELECT * FROM feedback 
      ORDER BY created_at DESC
    `);
    const feedback = stmt.all();

    res.json({
      success: true,
      count: feedback.length,
      data: feedback
    });

  } catch (error) {
    console.error('Error fetching feedback:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to retrieve feedback'
    });
  }
});

module.exports = router;