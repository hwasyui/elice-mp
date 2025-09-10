import express from 'express';
import { getDashboard } from '../controllers/dashboardController.js';
import auth from '../middleware/auth.js';

/**
 * @swagger
 * tags:
 *   name: Dashboard
 *   description: User dashboard endpoints
 */

/**
 * @swagger
 * /api/dashboard:
 *   get:
 *     tags: [Dashboard]
 *     summary: Get user dashboard stats
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Dashboard data
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 streakCount:
 *                   type: integer
 *                 badge:
 *                   type: string
 *                 percentCompleted:
 *                   type: integer
 *                 totalResources:
 *                   type: integer
 *                 completedResources:
 *                   type: integer
 */

const router = express.Router();
router.get('/', auth, getDashboard);
export default router;