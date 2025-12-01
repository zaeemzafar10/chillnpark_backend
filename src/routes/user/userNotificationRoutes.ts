
import express from 'express';
import  {userNotifications}  from '../../controllers/user/userNotificationController';
// import { validateToken , verifyUserToken } from '../../helper'


const userNotificationRoutes = express.Router();

 
userNotificationRoutes.get('/',  userNotifications);

export {
    userNotificationRoutes
}