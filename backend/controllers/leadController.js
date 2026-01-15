const Lead = require('../models/Lead');

// @desc    Get all leads with search, filter, sort, pagination
// @route   GET /api/leads
// @access  Public (for now)
const getLeads = async (req, res) => {
  try {
    const { 
      page = 1, 
      limit = 10, 
      search, 
      sort, 
      status, 
      source, 
      priority 
    } = req.query;

    // Build query
    const query = {};

    // Search functionality (Name, Email, Company)
    if (search) {
      query.$or = [
        { name: { $regex: search, $options: 'i' } },
        { email: { $regex: search, $options: 'i' } },
        { company: { $regex: search, $options: 'i' } },
      ];
    }

    // Filters
    if (status) query.status = status;
    if (source) query.source = source;
    if (priority) query.priority = priority;

    // Sorting
    // Format: ?sort=name (asc) or ?sort=-name (desc)
    // Default: -createdAt (newest first)
    const sortBy = sort ? sort.split(',').join(' ') : '-createdAt';

    // Pagination
    const pageNum = parseInt(page);
    const limitNum = parseInt(limit);
    const skip = (pageNum - 1) * limitNum;

    const leads = await Lead.find(query)
      .sort(sortBy)
      .skip(skip)
      .limit(limitNum);

    const total = await Lead.countDocuments(query);

    res.status(200).json({
      success: true,
      count: leads.length,
      total,
      page: pageNum,
      pages: Math.ceil(total / limitNum),
      data: leads,
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Get single lead
// @route   GET /api/leads/:id
// @access  Public
const getLead = async (req, res) => {
  try {
    const lead = await Lead.findById(req.params.id);

    if (!lead) {
      return res.status(404).json({ success: false, message: 'Lead not found' });
    }

    res.status(200).json({ success: true, data: lead });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Create new lead
// @route   POST /api/leads
// @access  Public
const createLead = async (req, res) => {
  try {
    const lead = await Lead.create(req.body);
    res.status(201).json({ success: true, data: lead });
  } catch (error) {
    if (error.code === 11000) {
        return res.status(400).json({ success: false, message: 'Email already exists' });
    }
    res.status(400).json({ success: false, message: error.message });
  }
};

// @desc    Update lead
// @route   PUT /api/leads/:id
// @access  Public
const updateLead = async (req, res) => {
  try {
    const lead = await Lead.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });

    if (!lead) {
      return res.status(404).json({ success: false, message: 'Lead not found' });
    }

    res.status(200).json({ success: true, data: lead });
  } catch (error) {
    res.status(400).json({ success: false, message: error.message });
  }
};

// @desc    Delete lead
// @route   DELETE /api/leads/:id
// @access  Public
const deleteLead = async (req, res) => {
  try {
    const lead = await Lead.findByIdAndDelete(req.params.id);

    if (!lead) {
      return res.status(404).json({ success: false, message: 'Lead not found' });
    }

    res.status(200).json({ success: true, data: {} });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Get analytics metrics
// @route   GET /api/analytics
// @access  Public
const getAnalytics = async (req, res) => {
    try {
        const totalLeads = await Lead.countDocuments();
        
        const leadsByStage = await Lead.aggregate([
            { $group: { _id: '$status', count: { $sum: 1 } } }
        ]);

        const conversionCount = await Lead.countDocuments({ status: 'Closed Won' });
        const conversionRate = totalLeads > 0 ? ((conversionCount / totalLeads) * 100).toFixed(1) : 0;

        res.status(200).json({
            success: true,
            data: {
                totalLeads,
                leadsByStage: leadsByStage.reduce((acc, curr) => {
                    acc[curr._id] = curr.count;
                    return acc;
                }, {}),
                conversionRate,
                convertedLeads: conversionCount
            }
        });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

module.exports = {
  getLeads,
  getLead,
  createLead,
  updateLead,
  deleteLead,
  getAnalytics
};
