/** @format */

require("dotenv").config();

const mysql = require("mysql2/promise");
const fs = require("fs");
const path = require("path");

const caCertificate = process.env.DB_CA_CERT
  ? process.env.DB_CA_CERT
  : fs.readFileSync(path.join(__dirname, "ca.pem"), "utf8");

const db = mysql.createPool({
  host: process.env.DB_HOST,
  port: Number(process.env.DB_PORT),
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,

  ssl: {
    minVersion: "TLSv1.2",
    ca: caCertificate,
    rejectUnauthorized: true,
  },

  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0,
});

db.getConnection()
  .then((connection) => {
    console.log("TiDB Cloud connected successfully!");
    connection.release();
  })
  .catch((error) => {
    console.log("Database connection failed:", error.message);
  });

module.exports = db;
