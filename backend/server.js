/** @format */

const express = require("express");
const cors = require("cors");
const db = require("./db.js");

const app = express();

app.use(express.json());
app.use(cors());

// POST API - Insert task
app.post("/to-do-list-data", async (req, res) => {
  console.log(req.body);

  const { task } = req.body;

  try {
    const [data] = await db.query(
      "INSERT INTO `to-do-list` (task) VALUES (?)",
      [task],
    );

    console.log("Task inserted:", data);

    res.status(201).send("Task added successfully");
  } catch (err) {
    console.log("Error inserting task:", err);
    return res.status(500).send("Database error");
  }
});

// GET API - Retrieve tasks

app.get("/to-do-list-data", (req, res) => {
  console.log(req.body);

  db.query("SELECT * FROM `to-do-list`", (err, data) => {
    if (err) {
      console.log("Error retrieving tasks:", err);
      return res.status(500).send("Database error");
    }

    console.log("Tasks retrieved successfully");

    res.status(200).json(data);
  });
});

// Start server

app.listen(3000, () => {
  console.log("Server running on port 3000");
});
