const Product = require('../models/Product');

// POST /products
exports.createProduct = async (req, res, next) => {
  try {
    const { name, category, price, stock, description } = req.body;
    const product = await Product.create({ name, category, price, stock, description });
    res.status(201).json(product);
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

    const [field, order] = sort.split('_'); // e.g. price_asc
    const sortObj = {};
    sortObj[field] = order === 'asc' ? 1 : -1;

    const products = await Product.find(query)
      .sort(sortObj)
      .skip((page - 1) * limit)
      .limit(Number(limit));

    const total = await Product.countDocuments(query);

    res.json({
      data: products,
      total,
      page: Number(page),
      pages: Math.ceil(total / limit)
    });
  } catch (err) {
    next(err);
  }
};

// PUT /products/:id
exports.updateProduct = async (req, res, next) => {
  try {
    const updated = await Product.findByIdAndUpdate(req.params.id, req.body, {
      new: true
    });
    res.json(updated);
  } catch (err) {
    next(err);
  }
};

// DELETE /products/:id
exports.deleteProduct = async (req, res, next) => {
  try {
    await Product.findByIdAndDelete(req.params.id);
    res.json({ message: 'Product deleted' });
  } catch (err) {
    next(err);
  }
};
