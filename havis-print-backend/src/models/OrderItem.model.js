const mongoose = require('mongoose');

const orderItemSchema = new mongoose.Schema(
    {
        order: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'Order',
            required: true,
        },
        product: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'Product',
            required: true,
        },
        quantity: {
            type: Number,
            required: [true, 'Quantity is required'],
            min: [1, 'Quantity must be at least 1'],
        },
        unitPrice: {
            type: Number,
            required: [true, 'Unit price is required'],
            min: [0, 'Unit price must be positive'],
        },
        subtotal: {
            type: Number,
            default: 0,
        },
        designFile: {
            type: String,
            default: null,
        },
        uploadDate: {
            type: Date,
            default: null,
        },
    },
    { timestamps: true }
);

// Auto-calculate subtotal before saving
orderItemSchema.pre('save', function (next) {
    this.subtotal = this.quantity * this.unitPrice;
    if (this.designFile && !this.uploadDate) {
        this.uploadDate = new Date();
    }
    next();
});

// Index for fast lookup of items by order (used in virtual populate)
orderItemSchema.index({ order: 1 });
orderItemSchema.index({ product: 1 });

module.exports = mongoose.model('OrderItem', orderItemSchema);
