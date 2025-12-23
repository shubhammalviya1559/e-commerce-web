const Order = require("../models/order");
const Cart = require("../models/cart");
const Product = require("../models/product");

const createOrder = async (req, res) => {
  try {
    const userId = req.user.id;

    
    const cart = await Cart.findOne({ userId }).populate(
      "items.product",
      "name price stock"
    );

    if (!cart || cart.items.length === 0) {
      return res.status(400).json({
        success: false,
        message: "Cart is empty",
      });
    }

    let totalAmount = 0;

    const orderItems = cart.items.map((item) => {
      totalAmount += item.product.price * item.quantity;

      return {
        product: item.product._id,
        quantity: item.quantity,
        price: item.product.price,
      };
    });

    // 2️⃣ Create order
    const order = await Order.create({
      buyer: userId,
      items: orderItems,
      totalAmount,
      status: "Pending",
    });

    // 3️⃣ Reduce product stock
    for (let item of cart.items) {
      await Product.findByIdAndUpdate(item.product._id, {
        $inc: { stock: -item.quantity },
      });
    }

    // 4️⃣ Clear cart
    cart.items = [];
    await cart.save();

    res.status(201).json({
      success: true,
      message: "Order placed successfully",
      order,
    });
  } catch (error) {
    console.error("CREATE ORDER ERROR 👉", error);
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};




const getUserOrders = async (req, res) => {
  try {
    const userId = req.user.id;

    const orders = await Order.find({ buyer: userId })
      .populate("items.product", "name price image")
      .sort({ createdAt: -1 });

    res.json({
      success: true,
      orders,
    });
  } catch (error) {
    console.error("GET USER ORDERS ERROR 👉", error);
    res.status(500).json({
      success: false,
      message: "Failed to fetch orders",
    });
  }
};




const updateOrderStatus = async (req, res) => {
    try {
        const { orderId } = req.params;
        const { status } = req.body;

        const order = await Order.findByIdAndUpdate(
            orderId,
            { status },
            { new: true }
        );

        if (!order) {
            return res.status(404).send({ success: false, message: "Order not found" });
        }

        res.json({ success: true, order });
    } catch (error) {
        console.error("Error updating order status:", error);
        res.status(500).send({
            success: false,
            message: "Error while updating order status",
            error: error.message,
        });
    }
};


const getAllOrders = async (req, res) => {
  try {
    const orders = await Order.find()
      .populate("buyer", "name email")
      .populate("items.product", "name price")
      .sort({ createdAt: -1 });

    res.json({
      success: true,
      orders,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to fetch all orders",
    });
  }
};


module.exports = {
    createOrder,
    getUserOrders,
    updateOrderStatus,
    getAllOrders,
};