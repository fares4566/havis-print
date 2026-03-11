const express = require('express');
const router = express.Router();
const authMiddleware = require('../middleware/auth.middleware');
const upload = require('../services/upload.service');

const {
    getAllOrders,
    getOrderById,
    createOrder,
    updateOrderStatus,
    deleteOrder,
} = require('../controllers/order.controller');

const {
    getItemsByOrder,
    addItem,
    updateItem,
    deleteItem,
} = require('../controllers/orderItem.controller');

// ─── Order routes ─────────────────────────────────────────────────────────────
router.get('/', authMiddleware, getAllOrders);
router.get('/:id', authMiddleware, getOrderById);
router.post('/', upload.array('designFiles'), createOrder);                               // Public — client form
router.patch('/:id/status', authMiddleware, updateOrderStatus);
router.delete('/:id', authMiddleware, deleteOrder);

// ─── Order Item sub-routes ────────────────────────────────────────────────────
router.get('/:orderId/items', authMiddleware, getItemsByOrder);
router.post(
    '/:orderId/items',
    authMiddleware,
    upload.single('designFile'),   // Multer handles multipart upload
    addItem
);
router.put('/:orderId/items/:itemId', authMiddleware, updateItem);
router.delete('/:orderId/items/:itemId', authMiddleware, deleteItem);

module.exports = router;
