
import express from 'express';
import { validateToken , verifyAdminToken } from '../../helper'
import { createNotification,getNotifications , getNotificationDetails} from '../../controllers/admin/adminNotificationController';

const adminNotificationRoutes = express.Router();

adminNotificationRoutes.post('/create', validateToken , verifyAdminToken ,  createNotification);
adminNotificationRoutes.get('/get', validateToken , verifyAdminToken , getNotifications);
adminNotificationRoutes.get('/get/:id', validateToken , verifyAdminToken , getNotificationDetails);



export {
    adminNotificationRoutes
}