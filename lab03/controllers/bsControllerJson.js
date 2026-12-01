import db from "../config/firebase.js";

// =====================================
// GET ALL Books
// =====================================
const myBooks = [
  {
    "id": 1,
    "title" : "Web Programming with PHP and MySQL",
    "author" : "Chumpol Mokarat",
    "publisher" : "RMUTTO",
    "pages" : 200,
    "rating" : 4.9,
    "description" :"Web Application Development with PHP language and MySQL database, PHP Framework for beginning learners.",
    "stock" : true,
    "tags" : [ "web", "programming", "php", "mysql" ]
  },
  {
    "id": 2,
    "title" : "Web Service Technology",
    "author" : "Chumpol Mokarat",
    "publisher" : "RMUTTO",
    "pages" : 160,
    "rating" : 4.5,
    "description" :"Web Application Development with React (Next.js), Node.js (Express) and Firebase database for design and develop the REST API.",
    "stock" : true,
    "tags" : [ "react", "nodejs", "firebase" ]
  }
];

export const getBooks = async (req, res) => {

  try {

    res.status(200).json(myBooks);
    // Status: 400
    // Status: 404

  } catch (error) {

    res.status(500).json({
      message: "Failed to fetch books.",
    });

  }

};


// =====================================
// GET Book by ID
// =====================================
export const getBookById = async (req, res) => {

  try {

    const bookId = req.params.id;
    const doc = myBooks.filter((b) => b.id === Number(bookId));

    if (!Array.isArray(doc) || doc.length === 0) {

      return res.status(404).json({
        message: "Book not found",
      });

    }

    res.status(200).json(doc[0]);

  } catch (error) {

    res.status(500).json({
      message: "Failed to fetch book.",
    });

  }

};


// =====================================
// ADD NEW Book
// =====================================
export const createBook = async (req, res) => {

  try {

    const {
      title,
      author,
      publisher,
      pages,
      rating,
      description,
      stock,
      tags,
    } = req.body;

    if (!title || !author || !stock) {

      return res.status(400).json({
        message: "Title, author and stock are required",
      });

    }

    const newBook = {
      title,
      author,
      publisher,
      pages: Number(pages) || 0,
      rating: Number(rating) || 0.0,
      description,
      stock,
      tags: [tags] || []
    };

    res.status(201).json({
      id: req.params.id,
      ...newBook,
    });

  } catch (error) {

    res.status(500).json({
      message: "Failed to create book.",
    });

  }

};


// =====================================
// UPDATE Book
// =====================================
export const updateBook = async (req, res) => {

  try {

    const id = req.params.id;
    const doc = myBooks.filter((item) => item.id === Number(id));

    if (!Array.isArray(doc) || doc.length === 0) {

      return res.status(404).json({
        message: "Book not found",
      });

    }

    const {
      title,
      author,
      publisher,
      pages,
      rating,
      description,
      stock,
      tags,
    } = req.body;

    const updateData = {
      title,
      author,
      publisher,
      pages: Number(pages) || 0,
      rating: Number(rating) || 0.0,
      description,
      stock,
      tags: [tags] || []
    };

    res.status(200).json({
      id: req.params.id,
      ...updateData,
    });

  } catch (error) {

    console.error(error);

    res.status(500).json({
      message: "Failed to update book.",
    });

  }

};


// =====================================
// DELETE Book
// =====================================
export const deleteBook = async (req, res) => {

  try {

    const id = req.params.id;
    const doc = myBooks.filter((item) => item.id === Number(id));

    if (!Array.isArray(doc) || doc.length === 0) {

      return res.status(404).json({
        message: "Book not found",
      });

    }

    res.status(200).json({
      message: "Book deleted successfully.",
      id: req.params.id,
    });

  } catch (error) {

    console.error(error);

    res.status(500).json({
      message: "Failed to delete book.",
    });

  }

};