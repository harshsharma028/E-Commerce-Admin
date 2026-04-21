const Order = require('../models/Order');
const Product = require('../models/Product');

// POST /orders
exports.createOrder = async (req, res, next) => {
  try {
    const { products, customerName } = req.body;
    
    // For simplicity, we assume one order per shop as per split strategy
    // We'll take the first product to identify the shop
    const firstProduct = await Product.findById(products[0].product);
    if (!firstProduct) return res.status(404).json({ success: false, message: 'Product not found' });

    let totalAmount = 0;
    for (const item of products) {
        const p = await Product.findById(item.product);
        totalAmount += (p.price * item.quantity);
    }

    const order = await Order.create({ 
        products, 
        totalAmount, 
        customerName,
        user: req.user.id,
        shop: firstProduct.shop
    });
    res.status(201).json({ success: true, data: order });
  } catch (err) {
    next(err);
  }
};

// GET /orders
exports.getOrders = async (req, res, next) => {
  try {
    const query = {};
    if (req.user.role === 'shop_owner') {
        query.shop = req.user.id;
    } else if (req.user.role === 'user') {
        query.user = req.user.id;
    }
    // admin role sees all (query empty)

    const orders = await Order.find(query)
        .populate('products.product')
        .populate('shop', 'shopName')
        .sort('-createdAt');
        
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
