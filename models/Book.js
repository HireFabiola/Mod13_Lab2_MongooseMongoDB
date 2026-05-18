// Import mongoose
const mongoose = require("mongoose");

// Create Book Schema
const bookSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
  },

  author: {
    type: String,
    required: true,
  },

  isbn: {
    type: String,
    unique: true,
  },

  publishedDate: {
    type: Date,
  },

  inStock: {
    type: Boolean,
    default: true,
  },
});

// Compile schema into model
const Book = mongoose.model("Book", bookSchema);

// Export model
module.exports = Book;