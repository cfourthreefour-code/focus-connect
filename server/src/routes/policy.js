const express = require('express');
const router = express.Router();
const { askPolicyQuestion } = require('../services/openai');
const db = require('../services/database');

/**
 * POST /api/policy/ask
 * Ask a question about policies
 */
router.post('/ask', async (req, res) => {
  const { question } = req.body;

  if (!question || question.trim().length < 5) {
    return res.status(400).json({
      success: false,
      error: 'Please provide a question (at least 5 characters)'
    });
  }

  try {
    const result = await askPolicyQuestion(question.trim());

    // Log the query for analytics
    const stmt = db.prepare(`
      INSERT INTO policy_queries (question, answer, response_time_ms)
      VALUES (?, ?, ?)
    `);
    stmt.run(question, result.answer, result.processingTime);

    res.json({
      success: true,
      ...result
    });

  } catch (error) {
    console.error('Policy search error:', error);
    res.status(500).json({
      success: false,
      error: 'Unable to process your question. Please try again.'
    });
  }
});

/**
 * GET /api/policy/documents
 * Get all policy documents
 */
router.get('/documents', (req, res) => {
  try {
    const stmt = db.prepare('SELECT * FROM policies ORDER BY title');
    const policies = stmt.all();

    res.json({
      success: true,
      count: policies.length,
      data: policies
    });

  } catch (error) {
    console.error('Error fetching policies:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to retrieve policies'
    });
  }
});

module.exports = router;