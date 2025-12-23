const Cart = require("../models/cart");

// GET Cart
const getCart = async (req, res) => {
  try {
    const cart = await Cart.findOne({ userId: req.user.id }).populate({
      path: 'items.product',  
      select: 'name price description category'
    });

    if (!cart) {
      return res.json({ success: true, message: "Cart is empty", cart: { items: [] } });
    }

    res.json({ success: true, cart });

  } catch (error) {
    console.error("Error fetching cart:", error);
    res.status(500).json({ success: false, message: "Error fetching cart", error: error.message });
  }
};


const addToCart = async (req, res) => {
  try {
    const userId = req.user.id;
    const { product, quantity } = req.body;

    if (!product || !quantity) {
      return res.status(400).json({ success: false, message: "Product & quantity required" });
    }

    let cart = await Cart.findOne({ userId });

    if (!cart) {
      
      cart = new Cart({
        userId,
        items: [{ product, quantity }]
      });
    } else {
      
      const existItem = cart.items.find((item) => item.product.toString() === product);
      
      if (existItem) {
        existItem.quantity += quantity;
      } else {
        cart.items.push({ product, quantity });
      }
    }

    await cart.save();

    const populatedCart = await cart.populate({
      path: 'items.product',
      select: 'name price description category'
    });

    res.status(200).json({
      success: true,
      message: "Added to cart",
      cart: populatedCart,
    });
    res.status(200).json({ success: true, cart: populatedCart });

  } catch (error) {
    console.error("Error adding to cart:", error);
    res.status(500).json({ success: false, message: "Error adding to cart", error: error.message });
  }
};

// REMOVE from Cart
const removeFromCart = async (req, res) => {
  try {
    const { productId } = req.params;
    const userId = req.user.id;

    let cart = await Cart.findOne({ userId });

    if (!cart) {
      return res.status(404).json({ success: false, message: "Cart not found" });
    }

    cart.items = cart.items.filter(item => item.product.toString() !== productId);

    await cart.save();

    const populatedCart = await cart.populate({
      path: 'items.product',
      select: 'name price description category'
    });

    res.status(200).json({ success: true, cart: populatedCart });

  } catch (error) {
    console.error("Error removing from cart:", error);
    res.status(500).json({ success: false, message: "Error removing from cart", error: error.message });
  }
};
const updateQuantity = async (req, res) => {
  try {
    const { productId } = req.params;
    const { quantity } = req.body;
    const userId = req.user.id; // ✅ FIX

    if (quantity < 1) {
      return res.status(400).json({ message: "Quantity must be at least 1" });
    }

    const cart = await Cart.findOne({ userId });

    if (!cart) {
      return res.status(404).json({ message: "Cart not found" });
    }

    const item = cart.items.find(
      (item) => item.product.toString() === productId
    );

    if (!item) {
      return res.status(404).json({ message: "Item not found in cart" });
    }

    item.quantity = quantity;
    await cart.save();

    const populatedCart = await cart.populate({
      path: "items.product",
      select: "name price description category image",
    });

    res.json({ success: true, cart: populatedCart });
  } catch (error) {
    res.status(500).json({ message: "Failed to update quantity" });
  }
};



module.exports = { getCart, addToCart, removeFromCart, updateQuantity };