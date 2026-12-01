import express from "express";

import {
  getBooks,
  getBookById,
  createBook,
  updateBook,
  deleteBook,
} from "../controllers/bsControllerJson.js";

const router = express.Router();

// GET all
router.get("/", getBooks);

// GET by ID
router.get("/:id", getBookById);

// POST new
router.post("/", createBook);

// PUT update
router.put("/:id", updateBook);

// DELETE
router.delete("/:id", deleteBook);

export default router;