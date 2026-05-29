const jwt = require('jsonwebtoken');

const auth = (req, res, next) => {
  const token = req.header('x-auth-token') || req.header('Authorization')?.replace('Bearer ', '');

  if (!token) {
    return res.status(401).json({ success: false, error: 'No token, authorization denied' });
  }

  try {
    // Check if it is a mock token for offline testing/memory fallback
    if (token.startsWith('mock_token_')) {
      const parts = token.split('_');
      // Format: mock_token_[role]_[email]
      const role = parts[2] || 'user';
      const email = parts[3] || 'mock@example.com';
      req.user = { id: 'mock_id_' + role, role, email };
      return next();
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET || 'appletree_secret');
    req.user = decoded.user;
    next();
  } catch (err) {
    res.status(401).json({ success: false, error: 'Token is not valid' });
  }
};

const adminOnly = (req, res, next) => {
  if (req.user && req.user.role === 'admin') {
    next();
  } else {
    res.status(403).json({ success: false, error: 'Access denied, admin access required' });
  }
};

module.exports = { auth, adminOnly };
