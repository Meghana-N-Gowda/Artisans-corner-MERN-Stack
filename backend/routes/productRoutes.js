const express = require('express');
const router = express.Router();
const { 
  getProducts, 
  getProductById, 
  createProduct, 
  updateProduct,
  deleteProduct, 
  getMyProducts 
} = require('../controllers/productController');
const { protect, authorize } = require('../middleware/authMiddleware');
const upload = require('../middleware/uploadMiddleware');

router.get('/', getProducts);
router.get('/:id', getProductById);
router.post('/', protect, authorize('vendor', 'admin'), upload.single('image'), createProduct);
router.put('/:id', protect, authorize('vendor', 'admin'), upload.single('image'), updateProduct);
router.delete('/:id', protect, authorize('vendor', 'admin'), deleteProduct);
router.get('/vendor/me', protect, authorize('vendor', 'admin'), getMyProducts);

module.exports = router;
