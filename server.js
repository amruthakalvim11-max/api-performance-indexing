import mongoose from "mongoose";
import User from "./models/User.js";

const MONGO_URI = "mongodb+srv://amrutha:Pournami82181@cluster0.vgrmzng.mongodb.net/?appName=Cluster0";

// Connect to MongoDB
mongoose.connect(MONGO_URI)
  .then(() => {
    console.log("MongoDB Connected ✅");
  })
  .catch((err) => {
    console.error("Connection Error:", err);
  });
// Add this comment
// Added email indexing for performance optimization