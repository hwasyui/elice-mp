import express from 'express';
import { searchResources, generateNotes } from '../controllers/resourceController.js';

const router = express.Router();

/**
 * @swagger
 * tags:
 *   name: Resources
 *   description: Search for resources (YouTube, Books, etc)
 */

/**
 * @swagger
 * /api/resources/search:
 *   get:
 *     tags: [Resources]
 *     summary: Search resources across YouTube and Google Books
 *     parameters:
 *       - in: query
 *         name: q
 *         schema:
 *           type: string
 *         required: true
 *         description: Search query
 *       - in: query
 *         name: limit
 *         schema:
 *           type: integer
 *         required: false
 *         description: Max results
 *     responses:
 *       200:
 *         description: Search results
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 results:
 *                   type: array
 *                   items:
 *                     type: object
 *                     properties:
 *                       source:
 *                         type: string
 *                       externalId:
 *                         type: string
 *                       title:
 *                         type: string
 *                       description:
 *                         type: string
 *                       thumbnail:
 *                         type: string
 *                       url:
 *                         type: string
 */
router.get('/search', searchResources);

/**
 * @swagger
 * /api/resources/generate-notes:
 *   post:
 *     tags: [Resources]
 *     summary: Generate notes from resources
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               query:
 *                 type: string
 *                 description: Query for generating notes
 *     responses:
 *       200:
 *         description: Notes generated successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 notes:
 *                   type: object
 *                   properties:
 *                     externalId:
 *                       type: string
 *                       nullable: true
 *                     title:
 *                       type: string
 *                     description:
 *                       type: string
 *                     thumbnail:
 *                       type: string
 *                       nullable: true
 *                     url:
 *                       type: string
 *                       nullable: true
 *                     category:
 *                       type: string
 */
router.post('/generate-notes', generateNotes);

export default router;
