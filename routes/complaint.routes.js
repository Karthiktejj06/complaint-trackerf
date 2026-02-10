import express from 'express';
import {
  getAllComplaints,
  getComplaintById,
  createComplaint,
  updateComplaintStatus,
  deleteComplaint
} from '../controllers/complaint.controller.js';

import authMiddleware from '../middleware/auth.middleware.js';

const router = express.Router();

// Public routes
router.get('/', getAllComplaints);
router.get('/:id', getComplaintById);
router.post('/', createComplaint);

// Admin protected routes
router.put('/:id', authMiddleware, updateComplaintStatus);
router.delete('/:id', authMiddleware, deleteComplaint);

export default router;