const express = require("express");
const connectDB = require("./config/db");
const movieRoutes = require("./routes/movieRoutes");
require("dotenv").config();

connectDB();

const app = express();

app.use(express.json());

app.use("/api", movieRoutes);

app.get("/", (req, res) => {
  res.send("API is active...");
});

app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).send("Something went wrong!");
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
