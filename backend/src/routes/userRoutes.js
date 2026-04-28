import express from 'express';
import { getUsers, createUser, deleteUser } from '../controllers/userController.js';
import { protect, authorize } from '../middleware/authMiddleware.js';

const router = express.Router();

// Apply protection and Admin-only authorization to all routes in this file
router.use(protect);
router.use(authorize('ADMIN'));

router.get('/', getUsers);
router.post('/', createUser);
router.delete('/:id', deleteUser);

export default router;
