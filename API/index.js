// // This file is saved inside the 'api' folder.

// const express = require("express");
// const { MongoClient } = require("mongodb");
// const dns = require("dns");
// const cors = require("cors");
// const multer = require("multer");

// const app = express();
// app.use(cors());

// const CONNECTION_STRING ="mongodb://localhost:27017";

// const DATABASENAME = "MyDb";
// let database;

// // Middleware instantiation
// app.use((req, res, next) => {
//   if (!database) {
//     return res.status(503).json({ error: "Database not connected yet." });
//   }
//   next();
// });

// console.log("Starting API...");
// console.log("Connecting to MongoDB...");

// async function start() {
//   try {
//     // Create client with timeouts so you see errors quickly
//     const client = new MongoClient(CONNECTION_STRING, {
//       serverSelectionTimeoutMS: 10000, // 10s
//       connectTimeoutMS: 10000,
//     });

//     await client.connect();

//     database = client.db(DATABASENAME);
//     console.log("Yay! Now connected to Cluster");

//     app.listen(5038, () => {
//       console.log("Server running on http://localhost:5038");
//     });
//   } catch (error) {
//     console.error("MongoDB connection failed:", error);
//     process.exit(1);
//   }
// }

// start();

// // ROUTES TO ALL METHODS

// // Get all books
// app.get("/api/books/GetBooks", async (req, res) => {
//   try {
//     const result = await database.collection("Books").find({}).toArray();
//     res.send(result);
//   } catch (error) {
//     console.error("Error fetching books:", error);
//     res.status(500).json({ error: "Failed to fetch books" });
//   }
// });

// // Add a book
// app.post("/api/books/AddBook", multer().none(), async (req, res) => {
//   try {
//     const numOfDocs = await database.collection("Books").countDocuments();

//     await database.collection("Books").insertOne({
//       id: String(numOfDocs + 1),
//       title: req.body.title,
//       desc: req.body.description,         
//       price: Number(req.body.price) || 0,
//     });

//     res.json("Added Successfully");
//   } catch (error) {
//     console.error("Error adding book:", error);
//     res.status(500).json({ error: "Failed to add book" });
//   }
// });

// // Delete book
// app.delete("/api/books/DeleteBook", async (req, res) => {
//   try {
//     await database.collection("Books").deleteOne({ id: req.query.id });
//     res.json("Deleted successfully!");
//   } catch (error) {
//     console.error("Error deleting book:", error);
//     res.status(500).json({ error: "Failed to delete book" });
//   }
// });

// // Update book
// app.put("/api/books/UpdateBook", multer().none(), async (req, res) => {
//   try {
//     const result = await database.collection("Books").updateOne(
//       { id: req.body.id },
//       {
//         $set: {
//           title: req.body.title,
//           desc: req.body.description,
//           price: Number(req.body.price) || 0,
//         },
//       }
//     );

//     if (result.modifiedCount > 0) {
//       res.json("Updated Successfully!");
//     } else {
//       res.status(404).json("Book not found or nothing changed.");
//     }
//   } catch (error) {
//     console.error("Error updating book:", error);
//     res.status(500).json({ error: "Failed to update book" });
//   }
// });

// This file is saved inside the 'api' folder.

const express = require("express");
const { MongoClient } = require("mongodb");
const cors = require("cors");
const multer = require("multer");

const app = express();
app.use(cors());
app.use(express.json()); // ✅ IMPORTANT: allows PUT to read JSON body

const CONNECTION_STRING = "mongodb://localhost:27017";
const DATABASENAME = "MyDb";

let database;

// Middleware instantiation
app.use((req, res, next) => {
  if (!database) {
    return res.status(503).json({ error: "Database not connected yet." });
  }
  next();
});

console.log("Starting API...");
console.log("Connecting to MongoDB...");

async function start() {
  try {
    const client = new MongoClient(CONNECTION_STRING, {
      serverSelectionTimeoutMS: 10000,
      connectTimeoutMS: 10000,
    });

    await client.connect();
    database = client.db(DATABASENAME);

    console.log("Yay! Now connected to MongoDB");

    app.listen(5038, () => {
      console.log("Server running on http://localhost:5038");
    });

  } catch (error) {
    console.error("MongoDB connection failed:", error);
    process.exit(1);
  }
}

start();


// =========================
// ROUTES
// =========================

// Get all books
app.get("/api/books/GetBooks", async (req, res) => {
  try {
    const result = await database.collection("Books").find({}).toArray();
    res.send(result);
  } catch (error) {
    console.error("Error fetching books:", error);
    res.status(500).json({ error: "Failed to fetch books" });
  }
});


// Add a book (still using FormData)
app.post("/api/books/AddBook", multer().none(), async (req, res) => {
  try {
    const numOfDocs = await database.collection("Books").countDocuments();

    await database.collection("Books").insertOne({
      id: String(numOfDocs + 1),
      title: req.body.title,
      desc: req.body.description,
      price: Number(req.body.price) || 0,
    });

    res.json("Added Successfully");

  } catch (error) {
    console.error("Error adding book:", error);
    res.status(500).json({ error: "Failed to add book" });
  }
});


// Delete book
app.delete("/api/books/DeleteBook", async (req, res) => {
  try {
    await database.collection("Books").deleteOne({ id: req.query.id });
    res.json("Deleted successfully!");
  } catch (error) {
    console.error("Error deleting book:", error);
    res.status(500).json({ error: "Failed to delete book" });
  }
});


// ✅ UPDATE BOOK (FIXED VERSION)
app.put("/api/books/UpdateBook", async (req, res) => {
  try {

    const result = await database.collection("Books").updateOne(
      { id: req.body.id },
      {
        $set: {
          title: req.body.title,
          desc: req.body.description,
          price: Number(req.body.price) || 0,
        }
      }
    );

    if (result.modifiedCount > 0) {
      res.json("Updated Successfully!");
    } else {
      res.status(404).json("Book not found or nothing changed.");
    }

  } catch (error) {
    console.error("Error updating book:", error);
    res.status(500).json({ error: "Failed to update book" });
  }
});