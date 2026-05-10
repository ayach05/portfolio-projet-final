const Project = require("../models/Project");

const getProjects = async (req, res) => {
  const projects = await Project.find().sort({ createdAt: -1 });
  res.json(projects);
};

const getProjectById = async (req, res) => {
  const project = await Project.findById(req.params.id);

  if (!project) {
    return res.status(404).json({ message: "Projet introuvable" });
  }

  res.json(project);
};

const createProject = async (req, res) => {
  const project = await Project.create(req.body);
  res.status(201).json(project);
};

const updateProject = async (req, res) => {
  const project = await Project.findByIdAndUpdate(req.params.id, req.body, {
    new: true,
  });

  if (!project) {
    return res.status(404).json({ message: "Projet introuvable" });
  }

  res.json(project);
};

const deleteProject = async (req, res) => {
  const project = await Project.findByIdAndDelete(req.params.id);

  if (!project) {
    return res.status(404).json({ message: "Projet introuvable" });
  }

  res.json({ message: "Projet supprimé" });
};

module.exports = {
  getProjects,
  getProjectById,
  createProject,
  updateProject,
  deleteProject,
};