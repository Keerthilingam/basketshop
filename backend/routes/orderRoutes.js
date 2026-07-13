import express from 'express';
import {
  createOrder,
  getUserOrders,
  getOrderById,
  updateOrderStatus,
  getAllOrders,
  markOrderAsPaid,
  getOrderStats,
} from '../controllers/orderController.js';
import { protect, admin } from '../middleware/authMiddleware.js';

const router = express.Router();

// Private routes (User)
router.post('/', protect, createOrder);
router.get('/', protect, getUserOrders);
router.get('/:id', protect, getOrderById);
router.put('/:id/pay', protect, markOrderAsPaid);

// Admin routes
router.get('/admin/stats', protect, admin, getOrderStats);
router.get('/admin/all', protect, admin, getAllOrders);
router.put('/:id', protect, admin, updateOrderStatus);

export default router;
