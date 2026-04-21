import express from "express";
import * as movieController from "../controllers/movieController.js";

const router = express.Router();

router.get("/", movieController.getAllMovies);
router.get("/upcoming", movieController.getUpcomingMovies);
router.get("/:id", movieController.getMovieById);
router.post("/", movieController.createMovie);
router.patch("/:id", movieController.updateMovie);
router.delete("/:id", movieController.deleteMovie);

export default router;
