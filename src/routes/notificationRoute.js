import { Router } from "express";
import {
    createNotificationController,
    // publishing,
    userNotifications,
    markAsReadController,
    deleteNotification,
    unreadCount,
    createPreference,
    getPreference,
    updatePreference
} from "../controller/notificationController.js";


const router = Router();

// publish the notification
// router.post('/notify', publishing);

// creating a notification
router.post('/notification', createNotificationController);

// getting user's notification 
router.get('/notifications/:user_id', userNotifications);

// mark as read
router.patch('/:notificationId/read', markAsReadController);

router.delete('/notification/:notificationId', deleteNotification);

//unread-count notification
router.get('/notification/:userId/unread-count', unreadCount);

// user preference routes
router.post('/user/:userId/preference', createPreference);

// get user preference
router.get('/user/:userId/preference', getPreference);

// modify user preference
router.patch('/user/:userId/preference', updatePreference)
export default router;