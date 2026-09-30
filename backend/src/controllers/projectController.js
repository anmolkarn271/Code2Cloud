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

const getProjectById = async (req, res) => {
    try {
        const project = await Project.findOne({
            _id: req.params.id,
            user: req.user.userId,
        });

        if (!project) {
            return res.status(404).json({
                message: "Project not found",
            });
        }

        res.json({
            project,
        });
    } catch (error) {
        console.error("Get project error:", error);

        res.status(500).json({
            message: "Server error",
        });
    }
};

const deleteProject = async (req, res) => {
    try {
        const project = await Project.findOneAndDelete({
            _id: req.params.id,
            user: req.user.userId,
        });

        if (!project) {
            return res.status(404).json({
                message: "Project not found",
            });
        }

        res.json({
            message: "Project deleted successfully",
            project,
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
    getProjectById,
    deleteProject,
};