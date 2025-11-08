import express from "express";
import Order from "../models/Order.js";



const router = express.Router();

router.post("/create", async (req, res) => {
  const { items, total, userId } = req.body;
  const order = await Order.create({ items, total, userId });
  res.json({ message: "Order placed successfully", order });
});

export default router;
