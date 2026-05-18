// Import mongoose
const mongoose = require("mongoose");

// Function to connect to the database
async function connectDB() {
    try {
        await mongoose.connect(process.env.MONGO_URI);
        // Log success message
        console.log("MongoDB connected");
    } catch (error) {
        // Log error message and exit process
        console.error("Database connection error:", error);

        process.exit(1);
    }
}

module.exports = connectDB;