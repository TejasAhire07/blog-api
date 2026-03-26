const mongoose = require("mongoose");

const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URL);
    console.log("MongoDB Connected Successfully!");
    
  } catch (err) {
    console.log("Database connection failed:", err);
    process.exit(1); // optional: exit app on failure
  }
};

module.exports = connectDB;