const Movie = require("../models/Movie");

exports.getAllMovies = async (req, res) => {
  try {
    const movies = await Movie.find({});
    res.status(200).json({ success: true, count: movies.length, data: movies });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
};

exports.getMovieById = async (req, res) => {
  try {
    const movie = await Movie.findById(req.params.id);

    if (!movie) {
      return res.status(404).json({ success: false, error: "Movie not found" });
    }

    res.status(200).json({ success: true, data: movie });
  } catch (error) {
    if (error.name === "CastError") {
      return res
        .status(400)
        .json({ success: false, error: "Invalid movie ID format" });
    }
    res.status(500).json({ success: false, error: error.message });
  }
};

exports.createMovie = async (req, res) => {
  try {
    const movie = await Movie.create(req.body);
    res.status(201).json({ success: true, data: movie });
  } catch (error) {
    if (error.name === "ValidationError") {
      const messages = Object.values(error.errors).map((val) => val.message);
      return res.status(400).json({ success: false, error: messages });
    }
    res.status(500).json({ success: false, error: error.message });
  }
};

exports.updateMovie = async (req, res) => {
  try {
    let movie = await Movie.findById(req.params.id);

    if (!movie) {
      return res.status(404).json({ success: false, error: "Movie not found" });
    }

    movie = await Movie.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });

    res.status(200).json({ success: true, data: movie });
  } catch (error) {
    if (error.name === "CastError") {
      return res
        .status(400)
        .json({ success: false, error: "Invalid movie ID format" });
    }
    if (error.name === "ValidationError") {
      const messages = Object.values(error.errors).map((val) => val.message);
      return res.status(400).json({ success: false, error: messages });
    }
    res.status(500).json({ success: false, error: error.message });
  }
};

// @desc    Delete movie by ID
// @route   DELETE /api/movies/:id
// @access  Public
exports.deleteMovie = async (req, res) => {
  try {
    const movie = await Movie.findById(req.params.id);

    if (!movie) {
      return res.status(404).json({ success: false, error: "Movie not found" });
    }

    await Movie.deleteOne({ _id: req.params.id }); // Use deleteOne or findByIdAndDelete for clearer intent

    res.status(200).json({ success: true, data: {} }); // Respond with empty data or a success message
  } catch (error) {
    if (error.name === "CastError") {
      return res
        .status(400)
        .json({ success: false, error: "Invalid movie ID format" });
    }
    res.status(500).json({ success: false, error: error.message });
  }
};
