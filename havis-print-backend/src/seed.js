/**
 * Seed script — creates a default admin account.
 * Run once: node src/seed.js
 */
require('dotenv').config();
const mongoose = require('mongoose');
const Admin = require('./models/Admin.model');

const seed = async () => {
    await mongoose.connect(process.env.MONGO_URI);
    console.log('DB connected.');

    const existing = await Admin.findOne({ username: 'admin' });
    if (existing) {
        console.log('✅ Admin already exists. Skipping seed.');
        process.exit(0);
    }

    const admin = new Admin({
        username: 'admin',
        passwordHash: 'admin123',   // Will be hashed by pre-save hook
        role: 'superadmin',
    });

    await admin.save();
    console.log('✅ Default admin created: username=admin  password=admin123');
    console.log('⚠️  Change the password immediately after first login!');
    process.exit(0);
};

seed().catch((err) => {
    console.error(err);
    process.exit(1);
});
