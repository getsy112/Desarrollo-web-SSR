
import express from 'express';

// Routes for handling project-related requests
import { showDashboard, showCreateForm } from './project.controller.js';

const router = express.Router();

// GET '/projects'
router.get('/', showDashboard);

// GET '/projects/create'
router.get('/create', showCreateForm);

export default router;
