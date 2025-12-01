import express from 'express';
import { adminAuthRoutes } from './authRoutes'; 
import { adminProtectedRoutes } from './adminProtectedRoutes';
import { adminUserRoutes } from './adminUserRoutes';
import { adminQueryRoutes } from './adminQueryRoutes';
import { adminContentRoutes } from './adminContentRoutes'
import { adminNotificationRoutes } from './adminNotificationRoutes';

const adminRoutes = express.Router();

adminRoutes.use('/auth' , adminAuthRoutes)
adminRoutes.use('/' , adminProtectedRoutes)
adminRoutes.use('/employee', adminUserRoutes)
adminRoutes.use('/query', adminQueryRoutes)
adminRoutes.use('/content', adminContentRoutes)
adminRoutes.use('/notification', adminNotificationRoutes)



export {
    adminRoutes
}