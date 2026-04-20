const express = require('express');
const { body } = require('express-validator');
const productController = require('../controllers/productController');
const authMiddleware = require('../middlewares/authMiddleware');
const validationMiddleware = require('../middlewares/validationMiddleware');

const router = express.Router();

router.use(authMiddleware);

router.post(
    '/',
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
router.put('/:id', productController.updateProduct);
router.delete('/:id', productController.deleteProduct);

module.exports = router;
