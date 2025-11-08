import express from "express";
import nodemailer from "nodemailer";
import dotenv from "dotenv";

dotenv.config();
const router = express.Router();

router.get("/send-test", async (req, res) => {
  try {
    // Create transporter
    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS,
      },
    });

    // Send mail
    const info = await transporter.sendMail({
      from: `"FoodApp Orders" <${process.env.EMAIL_USER}>`,
      to: process.env.EMAIL_USER, // send to your own mail for testing
      subject: "✅ Test Email from FoodApp Backend",
      text: "This is a test email to confirm that your NodeMailer setup works!",
    });

    console.log("Message sent:", info.messageId);
    res.json({ message: "Test email sent successfully!" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: err.message });
  }
});

export default router;
