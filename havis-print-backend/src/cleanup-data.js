const mongoose = require('mongoose');
require('dotenv').config();

const cleanProducts = async () => {
    try {
        console.log('Connecting to MongoDB...');
        await mongoose.connect(process.env.MONGO_URI);
        console.log('Connected.');

        const coll = mongoose.connection.db.collection('products');
        const catColl = mongoose.connection.db.collection('categories');
        
        const products = await coll.find({}).toArray();
        console.log(`Checking ${products.length} products...`);

        for (const p of products) {
            // Check if category is a valid ObjectId string or ObjectId object
            const isInvalid = !mongoose.Types.ObjectId.isValid(p.category);
            
            if (isInvalid) {
                console.log(`[INVALID] Product: "${p.name}" has category: "${p.category}"`);
                
                // Try to find matching category by name
                const category = await catColl.findOne({ name: p.category });
                
                if (category) {
                    await coll.updateOne({ _id: p._id }, { $set: { category: category._id } });
                    console.log(` -> Fixed: Updated to ObjectId(${category._id})`);
                } else {
                    // Fallback to a default category or null
                    console.warn(` -> Warning: No category found with name "${p.category}". Setting to null.`);
                    await coll.updateOne({ _id: p._id }, { $set: { category: null } });
                }
            } else {
                // It is valid, but let's make sure it's actually an ObjectId object, not just a string that looks like one
                if (typeof p.category === 'string') {
                    await coll.updateOne({ _id: p._id }, { $set: { category: new mongoose.Types.ObjectId(p.category) } });
                    console.log(`[CONVERTED] Product: "${p.name}" category string converted to ObjectId object.`);
                }
            }
        }

        console.log('Cleanup complete.');
        process.exit(0);
    } catch (err) {
        console.error('Fatal error:', err);
        process.exit(1);
    }
};

cleanProducts();
