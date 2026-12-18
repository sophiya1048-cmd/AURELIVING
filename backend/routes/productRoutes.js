const router = require('express').Router();
const { getCategories, getProducts, getProductById, addReview } = require('../controllers/productController');
const { protect } = require('../middleware/authMiddleware');
router.get('/categories', getCategories);
router.get('/', getProducts);
router.get('/:id', getProductById);
router.post('/:id/reviews', protect, addReview);
module.exports = router;
