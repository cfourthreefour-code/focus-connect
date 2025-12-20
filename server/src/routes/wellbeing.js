const express = require('express');
const router = express.Router();
const db = require('../services/database');

// get all wellbeing resources grouped by category
router.get('/', (req, res) => {
  try {
    const stmt = db.prepare('SELECT * FROM wellbeing_resources ORDER BY category_id');
    const resources = stmt.all();
    
    // group by category for nicer frontend display
    const grouped = {};
    resources.forEach(r => {
      if (!grouped[r.category_id]) {
        grouped[r.category_id] = {
          id: r.category_id,
          title: r.category_title,
          description: r.category_description,
          icon: r.category_icon,
          resources: []
        };
      }
      grouped[r.category_id].resources.push({
        id: r.id,
        title: r.title,
        description: r.description,
        contact: r.contact,
        url: r.url,
        type: r.resource_type
      });
    });
    
    res.json({
      success: true,
      categories: Object.values(grouped)
    });
  } catch (err) {
    console.error('error fetching wellbeing resources:', err);
    res.status(500).json({ success: false, error: 'Failed to get resources' });
  }
});

// get a random wellbeing tip
router.get('/tip', (req, res) => {
  try {
    // try to get from database first
    const tips = db.prepare('SELECT tip FROM wellbeing_tips WHERE is_active = 1').all();
    
    if (tips.length > 0) {
      const randomTip = tips[Math.floor(Math.random() * tips.length)];
      return res.json({ success: true, tip: randomTip.tip });
    }
    
    // fallback tips if database is empty
    const fallbackTips = [
      'Take a 5-minute break every hour. Your mind will thank you.',
      'Stay hydrated - keep a water bottle at your desk.',
      'A short walk outside can boost your mood and creativity.',
      'It\'s okay to say no. Boundaries protect your energy.',
      'Celebrate small wins. Progress is progress.',
      'Talk to a colleague today. Connection matters.'
    ];
    
    const randomTip = fallbackTips[Math.floor(Math.random() * fallbackTips.length)];
    res.json({ success: true, tip: randomTip });
    
  } catch (err) {
    console.error('error fetching tip:', err);
    res.status(500).json({ success: false, error: 'Failed to get tip' });
  }
});

module.exports = router;