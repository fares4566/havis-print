const mongoose = require('mongoose');
const dotenv = require('dotenv');
const Category = require('./models/Category.model');
const connectDB = require('./config/db');

dotenv.config();

const categories = [
    { name: 'Business Cards', description: 'Premium business cards' },
    { name: 'Stickers', description: 'Custom vinyl stickers' },
    { name: 'Flyers', description: 'Marketing flyers' },
    { name: 'Brochures', description: 'Multi-page brochures' },
    { name: 'Banners', description: 'Large outdoor banners' },
    { name: 'Roll-Ups', description: 'Portable display stands' },
    { name: 'Desk Pliable', description: 'Foldable desk displays' },
    { name: 'Cups & Mugs', description: 'Branded drinkware' },
    { name: 'Flags', description: 'Event flags' },
    { name: 'Bags (Sac)', description: 'Branded packaging' },
    { name: 'Custom Pens (Stylos)', description: 'Promotional pens' },
    { name: 'X-Banners', description: 'Lightweight banners' },
    { name: 'Large Format Printing', description: 'Specialized large prints' },
];

const seedCategories = async () => {
    try {
        await connectDB();
        
        // Check if categories already exist
        const count = await Category.countDocuments();
        if (count > 0) {
            console.log('Categories already exist. Skipping seed.');
            process.exit();
        }

        await Category.insertMany(categories);
        console.log('✅ Categories seeded successfully');
        process.exit();
    } catch (err) {
        console.error('Error seeding categories:', err);
        process.exit(1);
    }
};

seedCategories();
