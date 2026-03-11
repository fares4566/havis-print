const mongoose = require('mongoose');
const dotenv = require('dotenv');
const Product = require('./models/Product.model');
const Category = require('./models/Category.model');
const connectDB = require('./config/db');

dotenv.config();

const migrateProducts = async () => {
    try {
        await connectDB();
        
        const products = await Product.find({});
        console.log(`Found ${products.length} products to migrate.`);

        const categories = await Category.find({});
        const categoryMap = {};
        categories.forEach(cat => {
            categoryMap[cat.name] = cat._id;
        });

        for (let product of products) {
            if (typeof product.category === 'string') {
                const categoryId = categoryMap[product.category];
                if (categoryId) {
                    product.category = categoryId;
                    await product.save();
                    console.log(`Updated product: ${product.name}`);
                } else {
                    console.warn(`Category not found for product: ${product.name} (Category: ${product.category})`);
                }
            }
        }

        console.log('✅ Product migration complete');
        process.exit();
    } catch (err) {
        console.error('Error migrating products:', err);
        process.exit(1);
    }
};

migrateProducts();
