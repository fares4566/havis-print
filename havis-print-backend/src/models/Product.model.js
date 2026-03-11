const mongoose = require('mongoose');

const productSchema = new mongoose.Schema(
    {
        name: {
            type: String,
            required: [true, 'Product name is required'],
            trim: true,
        },
        description: {
            type: String,
            default: '',
        },
        basePrice: {
            type: Number,
            required: [true, 'Base price is required'],
            min: [0, 'Price must be positive'],
        },
        size: {
            type: String,
            default: '',
        },
        category: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'Category',
            required: [true, 'Category is required'],
        },
        image: {
            type: String,
            default: null,
        },
    },
    { timestamps: true }
);

// Index for fast sorted listing by category and name
productSchema.index({ category: 1, name: 1 });

module.exports = mongoose.model('Product', productSchema);
