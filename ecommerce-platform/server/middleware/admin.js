const auth = require('./auth');

const admin = async (req, res, next) => {
  try {
    // First authenticate the user
    await auth(req, res, (err) => {
      if (err) {
        return res.status(401).json({
          message: 'Authentication required'
        });
      }

      // Check if user is admin
      if (req.user.role !== 'admin') {
        return res.status(403).json({
          message: 'Access denied. Admin privileges required.'
        });
      }

      next();
    });

  } catch (error) {
    console.error('Admin middleware error:', error);
    res.status(500).json({
      message: 'Server error'
    });
  }
};

module.exports = admin; 