const Task = require('../models/Task');
const Project = require('../models/Project');

exports.getTasks = async (req, res) => {
  try {
    const { project, status, assignee, overdue } = req.query;
    let query = {};
    if (project) query.project = project;
    if (status) query.status = status;
    if (assignee) query.assignedTo = assignee;
    if (overdue === 'true') {
      query.dueDate = { $lt: new Date() };
      query.status = { $ne: 'Completed' };
    }
    const tasks = await Task.find(query).populate('project', 'name').populate('assignedTo', 'email').populate('createdBy', 'email');
    res.json(tasks);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.createTask = async (req, res) => {
  try {
    const { title, description, project, assignedTo, priority, dueDate } = req.body;
    const projectExists = await Project.findById(project);
    if (!projectExists) {
      return res.status(404).json({ message: 'Project not found' });
    }
    const task = new Task({
      title,
      description,
      project,
      assignedTo,
      priority,
      dueDate,
      createdBy: req.user.id
    });
    await task.save();
    await task.populate('project', 'name').populate('assignedTo', 'email').populate('createdBy', 'email');
    res.status(201).json(task);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.getTaskById = async (req, res) => {
  try {
    const task = await Task.findById(req.params.id).populate('project', 'name').populate('assignedTo', 'email').populate('createdBy', 'email');
    if (!task) {
      return res.status(404).json({ message: 'Task not found' });
    }
    res.json(task);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.updateTask = async (req, res) => {
  try {
    let task = await Task.findById(req.params.id);
    if (!task) {
      return res.status(404).json({ message: 'Task not found' });
    }
    Object.assign(task, req.body);
    await task.save();
    await task.populate('project', 'name').populate('assignedTo', 'email').populate('createdBy', 'email');
    res.json(task);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.deleteTask = async (req, res) => {
  try {
    const task = await Task.findById(req.params.id);
    if (!task) {
      return res.status(404).json({ message: 'Task not found' });
    }
    if (task.createdBy.toString() !== req.user.id && req.user.role !== 'Admin') {
      return res.status(403).json({ message: 'Access denied' });
    }
    await Task.deleteOne({ _id: req.params.id });
    res.json({ message: 'Task deleted' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.getDashboardOverview = async (req, res) => {
  try {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    let taskQuery = {};
    if (req.user.role !== 'Admin') {
      const userProjects = await Project.find({
        $or: [
          { owner: req.user.id },
          { members: req.user.id }
        ]
      }).select('_id');
      const projectIds = userProjects.map(p => p._id);
      taskQuery.project = { $in: projectIds };
    }
    const pending = await Task.countDocuments({ ...taskQuery, status: 'Pending' });
    const inProgress = await Task.countDocuments({ ...taskQuery, status: 'In Progress' });
    const completed = await Task.countDocuments({ ...taskQuery, status: 'Completed' });
    const overdue = await Task.countDocuments({
      ...taskQuery,
      status: { $ne: 'Completed' },
      dueDate: { $lt: today }
    });
    res.json({ pending, inProgress, completed, overdue });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.getProjectTasks = async (req, res) => {
  try {
    const tasks = await Task.find({ project: req.params.projectId }).populate('project', 'name').populate('assignedTo', 'email').populate('createdBy', 'email');
    res.json(tasks);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
