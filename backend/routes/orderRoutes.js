const express = require('express');
const { body } = require('express-validator');
const orderController = require('../controllers/orderController');
const authMiddleware = require('../middlewares/authMiddleware');
const validationMiddleware = require('../middlewares/validationMiddleware');

const router = express.Router();

router.use(authMiddleware);

router.get('/', orderController.getOrders);

router.put(
  '/:id/status',
  [body('status').isIn(['Pending', 'Shipped', 'Delivered'])],
  validationMiddleware,
  orderController.updateOrderStatus
);

module.exports = router;
