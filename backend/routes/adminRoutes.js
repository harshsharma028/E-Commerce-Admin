const express = require('express');
const adminController = require('../controllers/adminController');
const authMiddleware = require('../middlewares/authMiddleware');
const authorize = require('../middlewares/roleMiddleware');

const router = express.Router();

router.use(authMiddleware);
router.use(authorize('admin'));

router.get('/shops', adminController.getAllShops);
router.post('/shops', adminController.createShop);
router.put('/users/:id/status', adminController.updateUserStatus);

module.exports = router;
