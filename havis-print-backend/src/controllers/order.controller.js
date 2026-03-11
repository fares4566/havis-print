const Order = require('../models/Order.model');
const OrderItem = require('../models/OrderItem.model');
const Client = require('../models/Client.model');
const { calculateOrderTotal } = require('../services/price.service');

// GET /api/orders
const getAllOrders = async (req, res, next) => {
    try {
        const { status } = req.query;
        const filter = status ? { status } : {};
        const orders = await Order.find(filter)
            .select('client orderDate status totalPrice notes createdAt')
            .populate('client', 'name phone email')
            .populate({ 
                path: 'items', 
                select: 'product quantity unitPrice subtotal designFile uploadDate', // Add designFile and uploadDate
                populate: { path: 'product', select: 'name category' } 
            })
            .sort({ createdAt: -1 })
            .lean();
        res.json({ success: true, count: orders.length, data: orders });
    } catch (err) {
        next(err);
    }
};

// GET /api/orders/:id
const getOrderById = async (req, res, next) => {
    try {
        const order = await Order.findById(req.params.id)
            .populate('client', 'name phone email')
            .populate({ path: 'items', populate: { path: 'product', select: 'name category basePrice' } });
        if (!order) return res.status(404).json({ success: false, message: 'Order not found.' });
        res.json({ success: true, data: order });
    } catch (err) {
        next(err);
    }
};

// POST /api/orders  (public — called from the client order form)
const createOrder = async (req, res, next) => {
    try {
        let orderPayload = req.body;

        // If it's multipart (with design files), orderData will be a JSON string
        if (req.body.orderData) {
            try {
                orderPayload = JSON.parse(req.body.orderData);
            } catch (err) {
                return res.status(400).json({ success: false, message: 'Invalid order data format.' });
            }
        }

        const { client: clientData, items, notes } = orderPayload;

        // Find or create client by phone number
        let client = await Client.findOne({ phone: clientData.phone });
        if (!client) {
            client = await Client.create(clientData);
        }

        // Create the order shell
        const order = await Order.create({ client: client._id, notes });

        // Create all items and link them to the order
        const createdItems = [];
        let fileIndex = 0;
        for (let i = 0; i < items.length; i++) {
            const item = items[i];

            // Map file ONLY if item.hasFile is true
            let designFile = null;
            if (item.hasFile && req.files && req.files[fileIndex]) {
                designFile = req.files[fileIndex].filename;
                fileIndex++;
            }

            const orderItem = await OrderItem.create({
                order: order._id,
                product: item.product,
                quantity: item.quantity,
                unitPrice: item.unitPrice,
                designFile,
                uploadDate: designFile ? new Date() : null,
            });
            createdItems.push(orderItem);
        }

        // Update order's totalPrice
        order.totalPrice = calculateOrderTotal(createdItems);
        await order.save();

        const populated = await Order.findById(order._id)
            .populate('client', 'name phone email')
            .populate({ 
                path: 'items', 
                populate: { path: 'product', select: 'name category' } 
            });

        res.status(201).json({ success: true, data: populated });
    } catch (err) {
        next(err);
    }
};

// PATCH /api/orders/:id/status
const updateOrderStatus = async (req, res, next) => {
    try {
        const { status } = req.body;
        const validStatuses = ['Pending', 'In Production', 'Completed'];
        if (!validStatuses.includes(status)) {
            return res.status(400).json({ success: false, message: `Status must be one of: ${validStatuses.join(', ')}` });
        }

        const order = await Order.findByIdAndUpdate(
            req.params.id,
            { status },
            { new: true }
        ).populate('client', 'name phone email');

        if (!order) return res.status(404).json({ success: false, message: 'Order not found.' });
        res.json({ success: true, data: order });
    } catch (err) {
        next(err);
    }
};

// DELETE /api/orders/:id
const deleteOrder = async (req, res, next) => {
    try {
        const order = await Order.findByIdAndDelete(req.params.id);
        if (!order) return res.status(404).json({ success: false, message: 'Order not found.' });
        // Also remove associated items
        await OrderItem.deleteMany({ order: req.params.id });
        res.json({ success: true, message: 'Order and its items deleted successfully.' });
    } catch (err) {
        next(err);
    }
};

module.exports = { getAllOrders, getOrderById, createOrder, updateOrderStatus, deleteOrder };
