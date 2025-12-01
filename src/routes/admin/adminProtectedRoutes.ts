import express from 'express';
import  {userProfiles , editProfile , changePassword  }  from '../../controllers/admin/adminAuthController';
import { validateToken , verifyAdminToken } from '../../helper'
import { userImage } from '../../helper/image'

const adminProtectedRoutes = express.Router();


adminProtectedRoutes.get('/profile', validateToken , verifyAdminToken , userProfiles);
adminProtectedRoutes.put('/edit', userImage , validateToken , verifyAdminToken , editProfile);
adminProtectedRoutes.put('/changepassword', validateToken , verifyAdminToken , changePassword);
// adminProtectedRoutes.get('/dashboard', validateToken , verifyAdminToken , dashboardData);



export {
    adminProtectedRoutes
}