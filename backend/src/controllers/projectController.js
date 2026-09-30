const Project = require("../models/Project");

const createProject = async (req, res) => {
  try {
    const { projectName, repository, branch, framework } = req.body;

    if (!projectName || !repository || !branch || !framework) {
      return res.status(400).json({
        message: "All project fields are required",
      });
    }

    const project = await Project.create({
      user: req.user.userId,
      projectName,
      repository,
      branch,
      framework,
    });

    res.status(201).json({
      message: "Project created successfully",
      project,
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      message: "Server error",
    });
  }
};

const getProjects = async (req, res) => {
  try {
    const projects = await Project.find({
      user: req.user.userId,
    }).sort({ createdAt: -1 });

    res.json({
      projects,
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      message: "Server error",
    });
  }
};

module.exports = {
  createProject,
  getProjects,
};