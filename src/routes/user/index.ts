import express from 'express';
import { userAuthRoutes } from './authRoutes';
import { userProtectedRoutes } from './userProtectedRoutes';
import { userQueryRoutes } from './userQueryRoutes';
import { userNotificationRoutes } from './userNotificationRoutes';

const userRoutes = express.Router();

 userRoutes.use('/auth' , userAuthRoutes)
 userRoutes.use('/' , userProtectedRoutes)
 userRoutes.use('/content', userProtectedRoutes)
 userRoutes.use('/query', userQueryRoutes)
 userRoutes.use('/notification', userNotificationRoutes)

export {
    userRoutes
}