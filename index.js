import dotenv from "dotenv";
dotenv.config();

import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import authRoutes from "./routes/auth.js";
import productRoutes from "./routes/products.js";
import orderRoutes from "./routes/orders.js";
import Product from "./models/Product.js";
import paymentRoutes from "./routes/payment.js";
import testMailRoutes from "./routes/testMail.js";


const app = express();

app.use(cors({ origin: process.env.FRONTEND_URL }));
app.use(express.json());

mongoose.connect(process.env.MONGO_URI, {
  useNewUrlParser: true,
  useUnifiedTopology: true,
})
.then(() => console.log("✅ MongoDB connected"))
.catch((err) => console.error("❌ MongoDB connection error:", err.message));

app.use("/api/auth", authRoutes);
app.use("/api/products", productRoutes);
app.use("/api/orders", orderRoutes);
app.use("/api/payment", paymentRoutes);
app.use("/api/test", testMailRoutes);


// Seed one sandwich product (only once)
Product.findOne({ name: "Sandwich" }).then(p => {
  if (!p) Product.create({ name: "Sandwich", price: 120, image: "https://via.placeholder.com/200" });
});

app.listen(process.env.PORT, () => console.log("Server running"));
