/**
 * Reseed script — deletes and recreates the admin account with correct password.
 * Run: node src/reseed-admin.js
 */
require('dotenv').config();
const mongoose = require('mongoose');
const Admin = require('./models/Admin.model');

const reseed = async () => {
    await mongoose.connect(process.env.MONGO_URI);
    console.log('DB connected.');

    // Remove existing admin
    await Admin.deleteMany({ username: 'admin' });
    console.log('Removed existing admin.');

    // Create fresh admin — pre-save hook will hash passwordHash
    const admin = new Admin({
        username: 'admin',
        passwordHash: 'admin123',
        role: 'superadmin',
    });

    await admin.save();
    console.log('✅ Admin recreated: username=admin  password=admin123');
    process.exit(0);
};

reseed().catch((err) => {
    console.error(err);
    process.exit(1);
});
