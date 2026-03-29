const Order = require('../models/orderModel');

// @desc    Create new order
// @route   POST /api/orders
// @access  Private
const addOrderItems = async (req, res, next) => {
  try {
    const {
      orderItems,
      shippingAddress,
      paymentMethod,
      itemsPrice,
      totalPrice,
    } = req.body;

    if (orderItems && orderItems.length === 0) {
      res.status(400);
      throw new Error('No order items');
    } else {
      const order = new Order({
        orderItems,
        buyer: req.user._id,
        shippingAddress,
        paymentMethod,
        itemsPrice,
        totalPrice,
        isPaid: true, // For simplicity in this non-stripe version
        paidAt: Date.now(),
      });

      const createdOrder = await order.save();
      res.status(201).json(createdOrder);
    }
  } catch (error) {
    next(error);
  }
};

// @desc    Get order by ID
// @route   GET /api/orders/:id
// @access  Private
const getOrderById = async (req, res, next) => {
  try {
    const order = await Order.findById(req.params.id).populate('buyer', 'name email');

    if (order) {
      res.json(order);
    } else {
      res.status(404);
      throw new Error('Order not found');
    }
  } catch (error) {
    next(error);
  }
};

// @desc    Get logged in user orders
// @route   GET /api/orders/myorders
// @access  Private
const getMyOrders = async (req, res, next) => {
  try {
    const orders = await Order.find({ buyer: req.user._id });
    res.json(orders);
  } catch (error) {
    next(error);
  }
};

// @desc    Get all orders (Admin only)
// @route   GET /api/orders
// @access  Private/Admin
const getOrders = async (req, res, next) => {
  try {
    const orders = await Order.find({}).populate('buyer', 'id name');
    res.json(orders);
  } catch (error) {
    next(error);
  }
};

// @desc    Get vendor sales analytics
// @route   GET /api/orders/analytics
// @access  Private (Vendor/Admin only)
const getVendorAnalytics = async (req, res, next) => {
  try {
    const orders = await Order.find({ 'orderItems.vendor': req.user._id });
    
    const totalSales = orders.reduce((acc, order) => {
      // Only count items that belong to this vendor
      const vendorItems = order.orderItems.filter(item => item.vendor.toString() === req.user._id.toString());
      const vendorTotal = vendorItems.reduce((sum, item) => sum + (item.price * item.qty), 0);
      return acc + vendorTotal;
    }, 0);

    const vendorEarnings = totalSales * 0.95;
    const platformFee = totalSales * 0.05;

    res.json({
      totalOrders: orders.length,
      totalSales,
      vendorEarnings,
      platformFee,
      orders // For charts
    });
  } catch (error) {
    next(error);
  }
};

module.exports = { addOrderItems, getOrderById, getMyOrders, getOrders, getVendorAnalytics };
