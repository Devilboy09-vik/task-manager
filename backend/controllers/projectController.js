const Project = require('../models/Project');

exports.getProjects = async (req, res) => {
  try {
    let query;
    if (req.user.role === 'Admin') {
      query = Project.find();
    } else {
      query = Project.find({
        $or: [
          { owner: req.user.id },
          { members: req.user.id }
        ]
      });
    }
    const projects = await query.populate('owner', 'email').populate('members', 'email');
    res.json(projects);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.createProject = async (req, res) => {
  try {
    if (req.user.role !== 'Admin') {
      return res.status(403).json({ message: 'Only admins can create projects' });
    }
    const { name, description, members } = req.body;
    const project = new Project({
      name,
      description,
      owner: req.user.id,
      members: members || []
    });
    await project.save();
    await project.populate('owner', 'email').populate('members', 'email');
    res.status(201).json(project);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.getProjectById = async (req, res) => {
  try {
    const project = await Project.findById(req.params.id).populate('owner', 'email').populate('members', 'email');
    if (!project) {
      return res.status(404).json({ message: 'Project not found' });
    }
    res.json(project);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.updateProject = async (req, res) => {
  try {
    let project = await Project.findById(req.params.id);
    if (!project) {
      return res.status(404).json({ message: 'Project not found' });
    }
    if (project.owner.toString() !== req.user.id && req.user.role !== 'Admin') {
      return res.status(403).json({ message: 'Access denied' });
    }
    Object.assign(project, req.body);
    await project.save();
    await project.populate('owner', 'email').populate('members', 'email');
    res.json(project);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.deleteProject = async (req, res) => {
  try {
    const project = await Project.findById(req.params.id);
    if (!project) {
      return res.status(404).json({ message: 'Project not found' });
    }
    if (req.user.role !== 'Admin') {
      return res.status(403).json({ message: 'Only admins can delete projects' });
    }
    await Project.deleteOne({ _id: req.params.id });
    res.json({ message: 'Project deleted' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.addMember = async (req, res) => {
  try {
    const { userId } = req.body;
    const project = await Project.findById(req.params.id);
    if (!project) {
      return res.status(404).json({ message: 'Project not found' });
    }
    if (project.owner.toString() !== req.user.id && req.user.role !== 'Admin') {
      return res.status(403).json({ message: 'Access denied' });
    }
    if (!project.members.includes(userId)) {
      project.members.push(userId);
      await project.save();
    }
    await project.populate('owner', 'email').populate('members', 'email');
    res.json(project);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.removeMember = async (req, res) => {
  try {
    const { userId } = req.params;
    const project = await Project.findById(req.params.id);
    if (!project) {
      return res.status(404).json({ message: 'Project not found' });
    }
    if (project.owner.toString() !== req.user.id && req.user.role !== 'Admin') {
      return res.status(403).json({ message: 'Access denied' });
    }
    project.members = project.members.filter(id => id.toString() !== userId);
    await project.save();
    await project.populate('owner', 'email').populate('members', 'email');
    res.json(project);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
