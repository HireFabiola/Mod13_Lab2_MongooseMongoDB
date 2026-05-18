// Import express and Book model
const express = require("express");
const Book = require("../models/Book");

// Create router
const router = express.Router();

// CRUD Routes for Books
//////////////////////////
// CREATE - POST /
// Allow posting a single book or an array of books
router.post("/", async (req, res) => {
  try {
    let newBooks;

    if (Array.isArray(req.body)) {
      newBooks = await Book.insertMany(req.body);
    } else {
      newBooks = await Book.create(req.body);
    }
console.log(newBooks);
    res.status(201).json(newBooks);
  } catch (error) {
    res.status(500).json({
      error: "Failed to post book(s)"
    });
  }
});

// READ ALL - GET /
router.get("/", async (req, res) => {
  try {
    const books = await Book.find();
    res.status(200).json(books);
  } catch (error) {
    res.status(500).json({
      error: "Failed to retrieve books"
    });
  }
});

// READ ONE - GET /:id
router.get("/:id", async (req, res) => {
  try {
    const book = await Book.findById(req.params.id);

    if (!book) {
      return res.status(404).json({
        error: "Book not found"
      });
    }
    res.status(200).json(book);
  } catch (error) {
    if (error.name === "CastError") {
      return res.status(400).json({
        error: "Invalid book ID format"
      });
    }
    res.status(500).json({
      error: "Something went wrong"
    });
  }
});

// UPDATE - PUT /:id
router.put("/:id", async (req, res) => {
  try {
    const updatedBook = await Book.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );

    if (!updatedBook) {
      return res.status(404).json({ error: "Book not found" });
    }

    res.status(200).json(updatedBook);
  } catch (error) {
    res.status(400).json({ error: "Failed to update book" });
  }
});

// DELETE - DELETE /:id
router.delete("/:id", async (req, res) => {
  try {
    const deletedBook = await Book.findByIdAndDelete(req.params.id);

    if (!deletedBook) {
      return res.status(404).json({ error: "Book not found" });
    }

    res.status(200).json({
      message: "Book deleted successfully",
      deletedBook,
    });
  } catch (error) {
    res.status(500).json({
      error: "Failed to retrieve book for deletion"
    });
  }
});

module.exports = router;