const express = require("express");

console.log("🔥 githubRoutes.js LOADED");

const {
  getRepository,
  getBranches,
} = require("../services/githubService");

const router = express.Router();

router.get("/test", (req, res) => {
  res.json({
    message: "GitHub routes are working",
  });
});

router.get("/repository", async (req, res) => {
  try {
    const { owner, repo } = req.query;

    if (!owner || !repo) {
      return res.status(400).json({
        message: "Owner and repository name are required",
      });
    }

    const repository = await getRepository(owner, repo);

    res.json({
      repository,
    });
  } catch (error) {
    console.error(
      "GitHub repository error:",
      error.response?.data || error.message
    );

    res.status(error.response?.status || 500).json({
      message:
        error.response?.data?.message ||
        "Failed to fetch GitHub repository",
    });
  }
});

router.get("/branches", async (req, res) => {
  try {
    const { owner, repo } = req.query;

    if (!owner || !repo) {
      return res.status(400).json({
        message: "Owner and repository name are required",
      });
    }

    const branches = await getBranches(owner, repo);

    res.json({
      branches,
    });
  } catch (error) {
    console.error(
      "GitHub branches error:",
      error.response?.data || error.message
    );

    res.status(error.response?.status || 500).json({
      message:
        error.response?.data?.message ||
        "Failed to fetch GitHub branches",
    });
  }
});

module.exports = router;

