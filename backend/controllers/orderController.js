const Order = require('../models/Order');

// GET /orders
exports.getOrders = async (req, res, next) => {
  try {
    const orders = await Order.find().populate('products.product');
    res.json(orders);
  } catch (err) {
    next(err);
  }
};

// PUT /orders/:id/status
exports.updateOrderStatus = async (req, res, next) => {
  try {
    const { status } = req.body; // Pending / Shipped / Delivered
    const order = await Order.findByIdAndUpdate(
      req.params.id,
      { status },
      { new: true }
    );
    res.json(order);
  } catch (err) {
    next(err);
  }
};
