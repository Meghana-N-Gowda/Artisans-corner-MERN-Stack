const express = require('express');
const router = express.Router();
const { registerUser, loginUser, becomeVendor } = require('../controllers/userController');
const { protect } = require('../middleware/authMiddleware');

router.post('/register', registerUser);
router.post('/login', loginUser);
router.put('/become-vendor', protect, becomeVendor);

module.exports = router;
