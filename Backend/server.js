require("dotenv").config();
const express = require("express");
const cors = require("cors");
const bodyParser = require("body-parser");
const cartRoutes = require("./routes/cart");

const app = express();
const PORT = process.env.PORT || 5001;

app.use(cors({ origin: process.env.FRONTEND_URL || "http://localhost:3000" }));
app.use(bodyParser.json());

app.use("/api/cart", cartRoutes);

app.get("/", (req, res) => {
  res.json({ message: "Coco Rasoi and Cafe API is running!" });
});

app.listen(PORT, () => {
  console.log(`Bakery server running on http://localhost:${PORT}`);
});
