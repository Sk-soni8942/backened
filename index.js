require("dotenv").config();

const express = require("express");
const app = express();
const port = 3060;

app.get("/shyam", (req, res) => {
  res.send("Hello Shyam");
});
app.get("/login", (req, res) => {
  res.send("<h1>Welcome to server<h1>");
});

app.listen(process.env.port, () => {
  console.log(`Example app listening on port ${port}`);
});
