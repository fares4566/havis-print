const jwt = require('jsonwebtoken');
const Admin = require('../models/Admin.model');

// POST /api/auth/login
const login = async (req, res, next) => {
    try {
        const { username, password } = req.body;

        if (!username || !password) {
            return res.status(400).json({ success: false, message: 'Username and password are required.' });
        }

        const admin = await Admin.findOne({ username });
        if (!admin) {
            return res.status(401).json({ success: false, message: 'Invalid credentials.' });
        }

        const isMatch = await admin.comparePassword(password);
        if (!isMatch) {
            return res.status(401).json({ success: false, message: 'Invalid credentials.' });
        }

        const token = jwt.sign(
            { id: admin._id, username: admin.username, role: admin.role },
            process.env.JWT_SECRET,
            { expiresIn: process.env.JWT_EXPIRES_IN || '7d' }
        );

        res.json({
            success: true,
            token,
            admin: { id: admin._id, username: admin.username, role: admin.role },
        });
    } catch (err) {
        next(err);
    }
};

// POST /api/auth/logout  (client-side token disposal; server acknowledges)
const logout = (req, res) => {
    res.json({ success: true, message: 'Logged out successfully.' });
};

module.exports = { login, logout };
