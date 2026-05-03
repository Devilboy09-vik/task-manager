const express = require('express');
const authMiddleware = require('../middleware/auth');
const taskController = require('../controllers/taskController');

const router = express.Router();

router.use(authMiddleware);

router.get('/dashboard/overview', taskController.getDashboardOverview);
router.get('/', taskController.getTasks);
router.post('/', taskController.createTask);
router.get('/project/:projectId', taskController.getProjectTasks);
router.get('/:id', taskController.getTaskById);
router.put('/:id', taskController.updateTask);
router.delete('/:id', taskController.deleteTask);

module.exports = router;
