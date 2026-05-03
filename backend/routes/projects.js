const express = require('express');
const authMiddleware = require('../middleware/auth');
const roleCheck = require('../middleware/roleCheck');
const projectController = require('../controllers/projectController');

const router = express.Router();

router.use(authMiddleware);

router.get('/', projectController.getProjects);
router.post('/', roleCheck(['Admin']), projectController.createProject);
router.get('/:id', projectController.getProjectById);
router.put('/:id', projectController.updateProject);
router.delete('/:id', roleCheck(['Admin']), projectController.deleteProject);
router.post('/:id/members', projectController.addMember);
router.delete('/:id/members/:userId', projectController.removeMember);

module.exports = router;
