// src/routes/movieRoutes.js
const express = require("express");
const {
  getAllMovies,
  getMovieById,
  createMovie,
  updateMovie,
  deleteMovie,
} = require("../controllers/movieController");

const router = express.Router();

router.get("/movies/findAll", getAllMovies);
router.get("/movies/getById/:id", getMovieById);

router.post("/movies/create", createMovie);
router.put("/movies/update/:id", updateMovie);

router.delete("/movies/delete/:id", deleteMovie);

module.exports = router;
