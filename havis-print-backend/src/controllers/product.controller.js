const Product = require('../models/Product.model');
const Category = require('../models/Category.model');
const mongoose = require('mongoose');

// GET /api/products
const getAllProducts = async (req, res, next) => {
    try {
        const { category } = req.query;
        let filter = {};
        
        if (category) {
            if (mongoose.Types.ObjectId.isValid(category)) {
                filter.category = category;
            } else {
                // If it's a name instead of ID, try to find the category first
                const foundCategory = await Category.findOne({ name: category });
                if (foundCategory) {
                    filter.category = foundCategory._id;
                } else {
                    // Category not found by name either, return empty list or handle as error
                    return res.json({ success: true, count: 0, data: [] });
                }
            }
        }

        const products = await Product.find(filter)
            .populate('category')
            .sort({ name: 1 })
            .lean();
        res.json({ success: true, count: products.length, data: products });
    } catch (err) {
        next(err);
    }
};

// GET /api/products/:id
const getProductById = async (req, res, next) => {
    try {
        const product = await Product.findById(req.params.id).populate('category');
        if (!product) return res.status(404).json({ success: false, message: 'Product not found.' });
        res.json({ success: true, data: product });
    } catch (err) {
        next(err);
    }
};

// POST /api/products
const createProduct = async (req, res, next) => {
    try {
        let productData = req.body;
        
        // Handle multipart data (JSON string if productData field is used)
        if (req.body.productData) {
            productData = JSON.parse(req.body.productData);
        }

        const { name, description, basePrice, size, category } = productData;
        const image = req.file ? req.file.filename : null;

        const product = await Product.create({ 
            name, 
            description, 
            basePrice, 
            size, 
            category,
            image 
        });
        res.status(201).json({ success: true, data: product });
    } catch (err) {
        next(err);
    }
};

// PUT /api/products/:id
const updateProduct = async (req, res, next) => {
    try {
        let productData = req.body;

        if (req.body.productData) {
            productData = JSON.parse(req.body.productData);
        }

        const { name, description, basePrice, size, category } = productData;
        const updateObj = { name, description, basePrice, size, category };
        
        if (req.file) {
            updateObj.image = req.file.filename;
        }

        const product = await Product.findByIdAndUpdate(
            req.params.id,
            updateObj,
            { new: true, runValidators: true }
        );
        if (!product) return res.status(404).json({ success: false, message: 'Product not found.' });
        res.json({ success: true, data: product });
    } catch (err) {
        next(err);
    }
};

// DELETE /api/products/:id
const deleteProduct = async (req, res, next) => {
    try {
        const product = await Product.findByIdAndDelete(req.params.id);
        if (!product) return res.status(404).json({ success: false, message: 'Product not found.' });
        res.json({ success: true, message: 'Product deleted successfully.' });
    } catch (err) {
        next(err);
    }
};

module.exports = { getAllProducts, getProductById, createProduct, updateProduct, deleteProduct };
