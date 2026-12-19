
const express = require('express');
const router = express.Router();

const {
    addProduct,
    getProducts,
        updateProduct,
            getProductById

} = require('../controllers/productController');

router.post('/', addProduct);

router.get('/', getProducts);
router.put('/:id', updateProduct);
router.get('/:id', getProductById);

module.exports = router;