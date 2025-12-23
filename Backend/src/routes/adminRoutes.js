// src/routes/adminRoutes.js
const express = require('express');
const router = express.Router();
const {
  getAllUsers,
  updateUserStatus,
  deleteUser,
} = require('../controllers/userController');

const { requireSignIn } = require('../middlewares/authMiddleware');

// ✅ Add middleware to protect all routes
router.get("/users", requireSignIn, getAllUsers);
router.put('/users/status/:id', requireSignIn, updateUserStatus);
router.delete('/users/:id', requireSignIn, deleteUser);

module.exports = router;
