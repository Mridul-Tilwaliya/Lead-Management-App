const express = require('express');
const router = express.Router();
const {
  getLeads,
  getLead,
  createLead,
  updateLead,
  deleteLead,
  getAnalytics
} = require('../controllers/leadController');

router.route('/').get(getLeads).post(createLead);
router.route('/analytics').get(getAnalytics);
router.route('/:id').get(getLead).put(updateLead).delete(deleteLead);

module.exports = router;
