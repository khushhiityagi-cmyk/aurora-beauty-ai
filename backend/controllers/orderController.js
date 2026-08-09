const Order = require('../models/Order');
const sendEmail = require('../utils/sendEmail');

const addOrderItems = async (req, res) => {
  try {
    const { items, totalAmount, address, paymentId } = req.body;
    if (items && items.length === 0) {
      return res.status(400).json({ message: 'No order items' });
    } else {
     const orderItems = items.map((item) => ({
  productId: item.productId || item.id,
  name: item.name,
  imageUrl: item.image || item.imageUrl,
  qty: item.qty,
  price: item.price,
}));

const order = new Order({
  userId: req.user._id,
  items: orderItems,
  totalAmount,
  address,
  paymentId,
});
      const createdOrder = await order.save();
      // After 10 sec → Shipped
setTimeout(async () => {
  await Order.findByIdAndUpdate(createdOrder._id, {
    status: "Shipped",
    "tracking.shipped.status": true,
    "tracking.shipped.date": new Date(),
  });
}, 10000);

// After 20 sec → Out for Delivery
setTimeout(async () => {
  await Order.findByIdAndUpdate(createdOrder._id, {
    status: "Out for Delivery",
  });
}, 20000);

// After 30 sec → Delivered
setTimeout(async () => {
  await Order.findByIdAndUpdate(createdOrder._id, {
    status: "Delivered",
    "tracking.delivered.status": true,
    "tracking.delivered.date": new Date(),
  });
}, 30000);

      // Send Order Confirmation Email
      const message = `
        <h2>Order Confirmation</h2>
        <p>Hello ${req.user.name},</p>
        <p>Your order has been successfully placed! Order ID: <strong>${createdOrder._id}</strong></p>
        <p>Total Amount Paid: $${totalAmount.toFixed(2)}</p>
        <p>It will be shipped to: ${address.street}, ${address.city}</p>
        <p>Thank you for shopping with Aurora Beauty!</p>
      `;

      await sendEmail({
        email: req.user.email,
        subject: 'Aurora Beauty - Order Confirmation',
        message
      });

      res.status(201).json(createdOrder);
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const getMyOrders = async (req, res) => {
  try {
    const orders = await Order.find({ userId: req.user._id }).sort({ createdAt: -1 });
    res.json(orders);
  } catch (error) {
    console.error("getMyOrders Error:", error);
    res.status(500).json({ sucess:false, message: error.message });
  }
};
const getOrderById = async (req, res) => {
  try {
    const order = await Order.findById(req.params.id);

    if (!order) {
      return res.status(404).json({ message: "Order not found" });
    }

    // Only the owner or an admin can view the order
    if (
      order.userId.toString() !== req.user._id.toString() &&
      req.user.role !== "admin"
    ) {
      return res.status(401).json({ message: "Not authorized" });
    }

    res.json(order);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const getOrders = async (req, res) => {
  try {
    const orders = await Order.find({}).populate('userId', 'id name');
    res.json(orders);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const updateOrderStatus = async (req, res) => {
  try {
    const order = await Order.findById(req.params.id);

    if (!order) {
      return res.status(404).json({ message: "Order not found" });
    }

    order.status = "Return Requested";
    order.returnReason = req.body.reason;
    order.pickupDate = new Date(Date.now() + 24 * 60 * 60 * 1000); // Set pickup date to tomorrow

    await order.save();

    // After 10 sec → Pickup Scheduled
    setTimeout(async () => {
      await Order.findByIdAndUpdate(order._id, {
        status: "Pickup Scheduled",
      });
    }, 10000);

    // After 10 sec → Product Picked Up
    setTimeout(async () => {
      await Order.findByIdAndUpdate(order._id, {
        status: "Product Picked Up",
      });
    }, 20000);

    // After 10 sec → Refund Completed
    setTimeout(async () => {
      await Order.findByIdAndUpdate(order._id, {
        status: "Refund Completed",
        refundMessage:
          "Refund completed successfully. The amount will reflect in your original payment method within 5 business days.",
      });
    }, 30000);

    res.json(order);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = { addOrderItems, getMyOrders, getOrders, updateOrderStatus , getOrderById};
