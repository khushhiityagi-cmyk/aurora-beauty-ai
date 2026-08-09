const mongoose = require("mongoose");

const connectDB = async () => {
  try {
   

    const conn = await mongoose.connect(process.env.MONGO_URI);

    console.log("MongoDB Connected successfully");
  } catch (error) {
    console.error("Name:",error.name);
    console.error("Message:",error.message);
    console.error("Stack:.",error.stack);
    process.exit(1);
  }
};

module.exports = connectDB;