import express from "express";
import Stripe from "stripe";
import dotenv from "dotenv";
import nodemailer from "nodemailer";

dotenv.config();
const router = express.Router();
const stripe = new Stripe(process.env.STRIPE_SECRET_KEY);

router.post("/create-checkout-session", async (req, res) => {
  try {
    const { items, userEmail } = req.body;
    console.log("📨 Received payment request for:", userEmail);

    // 1️⃣ Create Stripe session
    const session = await stripe.checkout.sessions.create({
      payment_method_types: ["card"],
      mode: "payment",
      line_items: items.map((item) => ({
        price_data: {
          currency: "inr",
          product_data: { name: item.name },
          unit_amount: item.price * 100, // Stripe expects paise
        },
        quantity: item.quantity,
      })),
      success_url: `${process.env.FRONTEND_URL}/orders`,
      cancel_url: `${process.env.FRONTEND_URL}/cart`,
    });

    // 2️⃣ Send confirmation email (testing purpose)
    if (userEmail) {
      const transporter = nodemailer.createTransport({
        service: "gmail",
        auth: {
          user: process.env.EMAIL_USER,
          pass: process.env.EMAIL_PASS,
        },
      });

      console.log("📧 Sending confirmation email to:", userEmail);
      await transporter.sendMail({
        from: process.env.EMAIL_USER,
        to: userEmail,                    // ✅ send to customer’s email
  subject: "Order Confirmation",
  text: `Thank you for your order!
Your payment is being processed for ${items.length} item(s).`,
});
    }

    // 3️⃣ Send session URL back
    res.json({ url: session.url });
  } catch (err) {
    console.error("Stripe Error:", err);
    res.status(500).json({ error: err.message });
  }
});

export default router;
