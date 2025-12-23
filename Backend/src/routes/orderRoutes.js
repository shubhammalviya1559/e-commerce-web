const express = require('express');
const { createOrder, getUserOrders, updateOrderStatus,getAllOrders } = require('../controllers/orderController');
const { requireSignIn, isAdmin } = require('../middlewares/authMiddleware');

const router = express.Router();

router.post('/create-order', requireSignIn, createOrder);


router.get('/my-orders', requireSignIn, getUserOrders,);

router.get(
  "/all-orders",
  getAllOrders
);


router.put(
    '/order-status/:orderId',
    // requireSignIn,
    // isAdmin,
    updateOrderStatus
);

module.exports = router;