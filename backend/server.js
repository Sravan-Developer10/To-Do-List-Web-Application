/** @format */

const express = require("express");
const cors = require("cors");
const db = require("./db.js");

const app = express();

app.use(express.json());
app.use(cors());

const db = mysql.createConnection({
  host: "gateway01.ap-southeast-1.prod.aws.tidbcloud.com",
  password: "UB1v2FIKeHac0UM9",
  database: "to-do-list-app",
  user: "3tRBUZPYUbdgoxv.root",
});

db.connect((err) => {
  if (err) {
    console.log("Error connecting to database:", err);
    return;
  }

  console.log("Connected to database successfully");
});

// POST API - Insert task

app.post("/to-do-list-data", (req, res) => {
  console.log(req.body);

  const { task } = req.body;

  db.query(
    "INSERT INTO `to-do-list` (task) VALUES (?)",
    [task],
    (err, data) => {
      if (err) {
        console.log("Error inserting task:", err);
        return res.status(500).send("Database error");
      }

      console.log("Task inserted:", data);

      res.status(201).send("Task added successfully");
    },
  );
});

// GET API - Retrieve tasks

app.get("/to-do-list-data", (req, res) => {
  console.log(req.body);

  const { task } = req.body;
  db.query("SELECT * FROM `to-do-list`", (err, data) => {
    if (err) {
      console.log("Error retrieving tasks:", err);
      return res.status(500).send("Database error");
    }

    console.log("Tasks retrieved successfully");

    res.status(200).json(task);
  });
});

// Start server

app.listen(3000, () => {
  console.log("Server running on port 3000");
});
