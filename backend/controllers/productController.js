const Product = require('../models/Product');

// POST /products
exports.createProduct = async (req, res, next) => {
  try {
    const { name, category, price, stock, description } = req.body;
    const product = await Product.create({ 
      name, 
      category, 
      price, 
      stock, 
      description,
      shop: req.user.id 
    });
    res.status(201).json({ success: true, data: product });
  } catch (err) {
    next(err);
  }
};

// GET /products?page=&limit=&search=&sort=
exports.getProducts = async (req, res, next) => {
  try {
    const { page = 1, limit = 10, search = '', sort = 'createdAt_desc' } = req.query;

    const query = {
      $or: [
        { name: { $regex: search, $options: 'i' } },
        { category: { $regex: search, $options: 'i' } }
      ]
    };

    // If shop_owner, only show their products
    if (req.user && req.user.role === 'shop_owner') {
      query.shop = req.user.id;
    }

    const [field, order] = sort.split('_');
    const sortObj = {};
    sortObj[field || 'createdAt'] = order === 'asc' ? 1 : -1;

    const products = await Product.find(query)
      .populate('shop', 'name shopName')
      .sort(sortObj)
      .skip((Number(page) - 1) * Number(limit))
      .limit(Number(limit));

    const total = await Product.countDocuments(query);

    res.json({
      success: true,
      data: products,
      total,
      page: Number(page),
      pages: Math.ceil(total / Number(limit))
    });
  } catch (err) {
    next(err);
  }
};

// GET /products/:id
exports.getProductById = async (req, res, next) => {
  try {
    const product = await Product.findById(req.params.id);
    if (!product) {
      return res.status(404).json({ success: false, message: 'Product not found' });
    }
    res.json({ success: true, data: product });
  } catch (err) {
    next(err);
  }
};

// PUT /products/:id
exports.updateProduct = async (req, res, next) => {
  try {
    const updated = await Product.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true
    });
    if (!updated) {
      return res.status(404).json({ success: false, message: 'Product not found' });
    }
    res.json({ success: true, data: updated });
  } catch (err) {
    next(err);
  }
};

// DELETE /products/:id
exports.deleteProduct = async (req, res, next) => {
  try {
    const product = await Product.findByIdAndDelete(req.params.id);
    if (!product) {
      return res.status(404).json({ success: false, message: 'Product not found' });
    }
    res.json({ success: true, message: 'Product deleted' });
  } catch (err) {
    next(err);
  }
};
