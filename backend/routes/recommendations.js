import express from 'express';
import auth from '../middleware/auth.js';
import { getRecommendations } from '../controllers/recommendationController.js';

/**
 * @swagger
 * tags:
 *   name: Recommendations
 *   description: Personalized resource recommendations
 */

/**
 * @swagger
 * /api/recommendations:
 *   get:
 *     tags: [Recommendations]
 *     summary: Get personalized recommendations for the user
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: List of recommended resources
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 results:
 *                   type: array
 *                   items:
 *                     type: object
 */

const router = express.Router();
router.use(auth);
router.get('/', getRecommendations);

export default router;