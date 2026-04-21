const User = require('../models/User');

// GET /admin/shops
exports.getAllShops = async (req, res, next) => {
  try {
    const shops = await User.find({ role: 'shop_owner' }).select('-password');
    res.json({ success: true, data: shops });
  } catch (err) {
    next(err);
  }
};

// POST /admin/shops
exports.createShop = async (req, res, next) => {
  try {
    const { name, email, password, shopName } = req.body;
    
    const userExists = await User.findOne({ email });
    if (userExists) {
        return res.status(400).json({ success: false, message: 'Email already registered' });
    }

    const shop = await User.create({
        name,
        email,
        password,
        shopName,
        role: 'shop_owner'
    });

    res.status(201).json({ success: true, data: shop });
  } catch (err) {
    next(err);
  }
};

// PUT /admin/users/:id/status
exports.updateUserStatus = async (req, res, next) => {
  try {
    const { isActive } = req.body;
    const user = await User.findByIdAndUpdate(req.params.id, { isActive }, { new: true });
    if (!user) return res.status(404).json({ success: false, message: 'User not found' });
    res.json({ success: true, data: user });
  } catch (err) {
    next(err);
  }
};
