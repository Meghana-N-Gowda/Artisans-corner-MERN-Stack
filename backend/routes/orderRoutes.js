const express = require('express');
const router = express.Router();
const { 
  addOrderItems, 
  getOrderById, 
  getMyOrders,
  getOrders,
  getVendorAnalytics
} = require('../controllers/orderController');
const { protect, authorize } = require('../middleware/authMiddleware');

router.post('/', protect, addOrderItems);
router.get('/', protect, authorize('admin'), getOrders);
router.get('/myorders', protect, getMyOrders);
router.get('/analytics', protect, authorize('vendor', 'admin'), getVendorAnalytics);
router.get('/:id', protect, getOrderById);

module.exports = router;
