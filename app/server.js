// server.js
const express = require("express");
const app = express();

const SERVER_ID = process.env.SERVER_ID || "Unknown";

app.get("/", (req, res) => {
  console.log(`Request ke Server ${SERVER_ID}`);
  res.json({
    server: SERVER_ID,
    message: "Hello dari backend"
  });
});

app.listen(3000, () => {
  console.log(`Server ${SERVER_ID} jalan`);
});