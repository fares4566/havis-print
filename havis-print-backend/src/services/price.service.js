/**
 * Price Service
 * All price calculation logic lives here so it's easy to extend
 * (e.g. volume discounts, material surcharges, etc.)
 */

/**
 * Calculate an order item's subtotal.
 * @param {number} quantity
 * @param {number} unitPrice
 * @returns {number}
 */
const calculateSubtotal = (quantity, unitPrice) => {
    return parseFloat((quantity * unitPrice).toFixed(2));
};

/**
 * Calculate an order's total from an array of items.
 * @param {Array<{ subtotal: number }>} items
 * @returns {number}
 */
const calculateOrderTotal = (items) => {
    const total = items.reduce((sum, item) => sum + (item.subtotal || 0), 0);
    return parseFloat(total.toFixed(2));
};

module.exports = { calculateSubtotal, calculateOrderTotal };
