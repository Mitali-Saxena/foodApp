import mongoose from "mongoose";
import dotenv from "dotenv";
import Product from "./models/Product.js";

dotenv.config();

await mongoose.connect(process.env.MONGO_URI);

const items = [
  {
    title: "Veg Sandwich",
    description: "Fresh veggies with mayo",
    price: 80,
    image: "https://via.placeholder.com/150",
    category: "Sandwich"
  },
  {
    title: "Grilled Chicken Sandwich",
    description: "Grilled chicken with sauce",
    price: 150,
    image: "https://via.placeholder.com/150",
    category: "Sandwich"
  },
  {
    title: "Cheese Sandwich",
    description: "Loaded with cheese",
    price: 120,
    image: "https://via.placeholder.com/150",
    category: "Sandwich"
  }
];

await Product.deleteMany({});
await Product.insertMany(items);

console.log("✅ Products seeded successfully!");
process.exit();
