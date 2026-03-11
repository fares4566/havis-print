const path = require('path');
const OrderItem = require('../models/OrderItem.model');
const Order = require('../models/Order.model');
const { calculateSubtotal, calculateOrderTotal } = require('../services/price.service');

// GET /api/orders/:orderId/items
const getItemsByOrder = async (req, res, next) => {
    try {
        const items = await OrderItem.find({ order: req.params.orderId })
            .populate('product', 'name category basePrice');
        res.json({ success: true, count: items.length, data: items });
    } catch (err) {
        next(err);
    }
};

// POST /api/orders/:orderId/items  (multipart/form-data)
const addItem = async (req, res, next) => {
    try {
        const { product, quantity, unitPrice } = req.body;

        // Build design file path if a file was uploaded
        let designFile = null;
        if (req.file) {
            designFile = `/uploads/${req.params.orderId}/${req.file.filename}`;
        }

        const item = await OrderItem.create({
            order: req.params.orderId,
            product,
            quantity: Number(quantity),
            unitPrice: Number(unitPrice),
            designFile,
        });

        // Recalculate order total
        await recalculateOrderTotal(req.params.orderId);

        res.status(201).json({ success: true, data: item });
    } catch (err) {
        next(err);
    }
};

// PUT /api/orders/:orderId/items/:itemId
const updateItem = async (req, res, next) => {
    try {
        const { quantity, unitPrice } = req.body;

        const item = await OrderItem.findOneAndUpdate(
            { _id: req.params.itemId, order: req.params.orderId },
            { quantity: Number(quantity), unitPrice: Number(unitPrice) },
            { new: true, runValidators: true }
        );
        if (!item) return res.status(404).json({ success: false, message: 'Item not found.' });

        // Re-trigger subtotal calculation
        item.subtotal = calculateSubtotal(item.quantity, item.unitPrice);
        await item.save();

        await recalculateOrderTotal(req.params.orderId);

        res.json({ success: true, data: item });
    } catch (err) {
        next(err);
    }
};

// DELETE /api/orders/:orderId/items/:itemId
const deleteItem = async (req, res, next) => {
    try {
        const item = await OrderItem.findOneAndDelete({
            _id: req.params.itemId,
            order: req.params.orderId,
        });
        if (!item) return res.status(404).json({ success: false, message: 'Item not found.' });

        await recalculateOrderTotal(req.params.orderId);

        res.json({ success: true, message: 'Item removed.' });
    } catch (err) {
        next(err);
    }
};

// Helper: recalculate and save order totalPrice after any item change
const recalculateOrderTotal = async (orderId) => {
    const items = await OrderItem.find({ order: orderId });
    const total = calculateOrderTotal(items);
    await Order.findByIdAndUpdate(orderId, { totalPrice: total });
};

module.exports = { getItemsByOrder, addItem, updateItem, deleteItem };
