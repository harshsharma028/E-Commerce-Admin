const express = require('express');
const { body } = require('express-validator');
const productController = require('../controllers/productController');
const authMiddleware = require('../middlewares/authMiddleware');
const authorize = require('../middlewares/roleMiddleware');
const validationMiddleware = require('../middlewares/validationMiddleware');

const router = express.Router();

router.use(authMiddleware);

router.post(
    '/',
    authorize('shop_owner'),
    [
        body('name').notEmpty(),
        body('category').notEmpty(),
        body('price').isNumeric()
    ],
    validationMiddleware,
    productController.createProduct
);

router.get('/', productController.getProducts);
router.get('/:id', productController.getProductById);

router.put('/:id', authorize('shop_owner'), productController.updateProduct);
router.delete('/:id', authorize('shop_owner'), productController.deleteProduct);

module.exports = router;
