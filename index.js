const express = require("express");
const path = require("path");

// app is an object returned from express 
const app = express();

const { Pool } = require("pg");
require("dotenv").config();

// pool is an object returned from Pool Class, the constructer have one argument as an object 
const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
  ssl: { rejectUnauthorized: false },
});


app.use(express.json());

app.get("/db-check", async (req, res) => {
  const result = await pool.query("SELECT NOW()");
  res.json(result.rows[0]);
});


app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "index.html"));
});

app.listen(3000, () => {
  console.log("App is listening on port 3000");
});
