const express = require('express');
const { getCart, addToCart, removeFromCart, updateQuantity} = require('../controllers/cartController');
const { requireSignIn } = require('../middlewares/authMiddleware');

const router = express.Router();

router.use(requireSignIn); 

router.get('/', getCart);
router.post('/add', addToCart);
router.delete('/remove/:productId', removeFromCart);
router.put('/update/:productId', updateQuantity);   

module.exports = router;
