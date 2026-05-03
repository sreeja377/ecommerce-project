/*const express = require("express");
const router = express.Router();
const Order = require("../models/Order");

// Create order
router.post("/", async (req, res) => {
  try {
    const order = new Order(req.body);
    await order.save();
    res.json(order);
  } catch (err) {
    console.log(err);
    res.status(500).json({ message: "Error creating order" });
  }
});

// Get orders
router.get("/", async (req, res) => {
  try {
    const orders = await Order.find();
    res.json(orders);
  } catch (err) {
    res.status(500).json({ message: "Error fetching orders" });
  }
});

module.exports = router;*/
const express = require("express");
const router = express.Router();
const Order = require("../models/Order");
const auth = require("../middleware/auth");

// ✅ PROTECTED
router.post("/", auth, async (req, res) => {
  try {
    const { items, total } = req.body;

    const newOrder = new Order({
      items,
      total,
      userId: req.user.id   // optional (good practice)
    });

    await newOrder.save();

    res.json({ message: "Order placed successfully" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});
// ✅ Create Order
/*router.post("/", async (req, res) => {
  try {
    const { items, total } = req.body;

    const newOrder = new Order({ items, total });
    await newOrder.save();

    res.json({ message: "Order placed successfully" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});*/

// ✅ Get Orders
router.get("/", async (req, res) => {
  const orders = await Order.find().sort({ createdAt: -1 });
  res.json(orders);
});

module.exports = router;