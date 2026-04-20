const Order = require('../models/Order');

// POST /orders
exports.createOrder = async (req, res, next) => {
  try {
    const { products, totalAmount, customerName } = req.body;
    const order = await Order.create({ products, totalAmount, customerName });
    res.status(201).json({ success: true, data: order });
  } catch (err) {
    next(err);
  }
};

// GET /orders
exports.getOrders = async (req, res, next) => {
  try {
    const orders = await Order.find().populate('products.product').sort('-createdAt');
    res.json({ success: true, data: orders });
  } catch (err) {
    next(err);
  }
};

// GET /orders/:id
exports.getOrderById = async (req, res, next) => {
  try {
    const order = await Order.findById(req.params.id).populate('products.product');
    if (!order) {
      return res.status(404).json({ success: false, message: 'Order not found' });
    }
    res.json({ success: true, data: order });
  } catch (err) {
    next(err);
  }
};

// PUT /orders/:id/status
exports.updateOrderStatus = async (req, res, next) => {
  try {
    const { status } = req.body;
    const order = await Order.findByIdAndUpdate(
      req.params.id,
      { status },
      { new: true, runValidators: true }
    );
    if (!order) {
      return res.status(404).json({ success: false, message: 'Order not found' });
    }
    res.json({ success: true, data: order });
  } catch (err) {
    next(err);
  }
};

// DELETE /orders/:id
exports.deleteOrder = async (req, res, next) => {
  try {
    const order = await Order.findByIdAndDelete(req.params.id);
    if (!order) {
      return res.status(404).json({ success: false, message: 'Order not found' });
    }
    res.json({ success: true, message: 'Order deleted' });
  } catch (err) {
    next(err);
  }
};
