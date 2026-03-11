/**
 * Seed script for products.
 * node src/seed-products.js
 */
require('dotenv').config();
const mongoose = require('mongoose');
const Product = require('./models/Product.model');

const products = [
    { name: 'Business Cards Standard', description: '85x55mm, 350gsm', basePrice: 50, category: 'Business Cards', image: 'bc_std.jpg' },
    { name: 'Business Cards Premium', description: '85x55mm, 450gsm, Velvet Lamination', basePrice: 80, category: 'Business Cards', image: 'bc_prem.jpg' },
    { name: 'Round Stickers', description: '5cm circular, vinyl', basePrice: 30, category: 'Stickers', image: 'stickers.jpg' },
    { name: 'Flyers A5', description: 'A5, 135gsm silk', basePrice: 120, category: 'Flyers', image: 'flyer_a5.jpg' },
    { name: 'Standard Roll-Up', description: '85x200cm, with stand', basePrice: 250, category: 'Roll-Ups', image: 'rollup_std.jpg' }
];

const seed = async () => {
    await mongoose.connect(process.env.MONGO_URI);
    console.log('DB connected.');

    await Product.deleteMany({});
    console.log('Cleared existing products.');

    await Product.insertMany(products);
    console.log('✅ Products seeded successfully.');
    process.exit(0);
};

seed().catch((err) => {
    console.error(err);
    process.exit(1);
});
