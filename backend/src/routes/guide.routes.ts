import express from 'express';
import {
  getGuides,
  getGuideBySlug,
  adminGetGuides,
  adminGetGuideById,
  adminCreateGuide,
  adminUpdateGuide,
  adminDeleteGuide,
  adminUploadGuideImage,
  adminDeleteGuideImage,
  adminSetPrimaryGuideImage,
} from '../controllers/guide.controller.js';
import { authenticate, authorize } from '../middleware/auth.js';
import { upload } from '../utils/upload.js';

const router = express.Router();

// Public
router.get('/', getGuides);

// Admin
router.get('/admin', authenticate, authorize('SUPER_ADMIN', 'ADMIN', 'EDITOR'), adminGetGuides);
router.post('/admin', authenticate, authorize('SUPER_ADMIN', 'ADMIN'), adminCreateGuide);
router.get('/admin/:id', authenticate, authorize('SUPER_ADMIN', 'ADMIN', 'EDITOR'), adminGetGuideById);
router.patch('/admin/:id', authenticate, authorize('SUPER_ADMIN', 'ADMIN'), adminUpdateGuide);
router.delete('/admin/:id', authenticate, authorize('SUPER_ADMIN', 'ADMIN'), adminDeleteGuide);
router.post('/admin/:id/images', authenticate, authorize('SUPER_ADMIN', 'ADMIN'), upload.single('image'), adminUploadGuideImage);
router.delete('/admin/:id/images/:imageId', authenticate, authorize('SUPER_ADMIN', 'ADMIN'), adminDeleteGuideImage);
router.patch('/admin/:id/images/:imageId/primary', authenticate, authorize('SUPER_ADMIN', 'ADMIN'), adminSetPrimaryGuideImage);

// Public dynamic
router.get('/:slug', getGuideBySlug);

export default router;
