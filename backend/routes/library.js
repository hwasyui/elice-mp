import express from 'express';
import auth from '../middleware/auth.js';
import { saveToLibrary, listLibrary, updateSaved, removeSaved, getSavedResource } from '../controllers/libraryController.js';
import validate from '../middleware/validate.js';
import { saveResourceSchema, updateSavedSchema } from '../utils/validators.js';

/**
 * @swagger
 * tags:
 *   name: Library
 *   description: User saved resources library
 */

/**
 * @swagger
 * /api/library:
 *   get:
 *     tags: [Library]
 *     summary: List all saved resources for the user or by userId (admin)
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: query
 *         name: userId
 *         schema:
 *           type: string
 *         required: false
 *         description: User ID to list saved resources for (admin only)
 *     responses:
 *       200:
 *         description: List of saved resources
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 items:
 *                   type: array
 *                   items:
 *                     type: object
 */

/**
 * @swagger
 * /api/library/save:
 *   post:
 *     tags: [Library]
 *     summary: Save a resource to the user's library
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               resourceId:
 *                 type: string
 *               notes:
 *                 type: string
 *               tags:
 *                 type: array
 *                 items:
 *                   type: string
 *               category:
 *                 type: string
 *     responses:
 *       200:
 *         description: Resource saved
 */

/**
 * @swagger
 * /api/library/{id}:
 *   patch:
 *     tags: [Library]
 *     summary: Update a saved resource (status, notes, etc)
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: string
 *         required: true
 *         description: Saved resource ID
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               status:
 *                 type: string
 *                 enum: [saved, in_progress, completed]
 *               notes:
 *                 type: string
 *               tags:
 *                 type: array
 *                 items:
 *                   type: string
 *               category:
 *                 type: string
 *     responses:
 *       200:
 *         description: Saved resource updated
 */

/**
 * @swagger
 * /api/library/{id}:
 *   delete:
 *     tags: [Library]
 *     summary: Remove a saved resource from the library
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: string
 *         required: true
 *         description: Saved resource ID
 *     responses:
 *       200:
 *         description: Saved resource removed
 */

/**
 * @swagger
 * /api/library/{id}:
 *   get:
 *     tags: [Library]
 *     summary: Get detail of a saved resource
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: string
 *         required: true
 *         description: Saved resource ID
 *     responses:
 *       200:
 *         description: Saved resource detail
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 item:
 *                   type: object
 */

const router = express.Router();

router.use(auth);
router.post('/save', validate(saveResourceSchema), saveToLibrary);
router.get('/', listLibrary);
router.patch('/:id', validate(updateSavedSchema), updateSaved);
router.delete('/:id', removeSaved);
router.get('/:id', getSavedResource);

export default router;
