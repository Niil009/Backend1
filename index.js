require("dotenv").config();
const express = require("express");
const app = express();
const port = 3000;

app.get("/", (req, res) => {
  res.send("Hello World!");
});

app.get("/contact", (req, res) => {
  res.send("You are in contact page");
});

app.get("/login", (req, res) => {
  res.send("<h1>Niil great</h1>");
});

app.get("/protien", (req, res) => {
  res.send("<h3>You need protien bitch</h3>");
});

app.listen(process.env.PORT, () => {
  console.log(`Example app listening on port ${port}`);
});
