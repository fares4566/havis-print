const jwt = require('jsonwebtoken');

const authMiddleware = (req, res, next) => {
    // TOTAL BYPASS FOR DEBUGGING
    console.log('DEBUG: Auth TOTAL BYPASS TRIGGERED');
    req.admin = { id: 'dev-admin', username: 'dev' };
    return next();
};

module.exports = authMiddleware;
