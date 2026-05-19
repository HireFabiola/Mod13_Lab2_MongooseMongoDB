// Load environment variables from .env file
require("dotenv").config();

// Import express and database connection function
const express = require("express");
const connectDB = require("./db/connection");

// Create express app
const app = express();

// Set port from environment variable or default to 3000
const PORT = process.env.PORT || 3000;

// Log the MongoDB URI to verify it's being loaded correctly
console.log("MONGO_URI:", process.env.MONGO_URI);

// Middleware
app.use(express.json());

// Import and use book routes
const bookRoutes = require("./routes/bookRoutes");
// Use book routes with /api/books prefix
app.use("/api/books", bookRoutes);

// Use book routes with /books prefix
app.use("/books", bookRoutes);

// Connect Database
connectDB();

// Test Route
app.get("/", (req, res) => {
    res.send("Digital Bookshelf API is running");
});

// Start Server
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});