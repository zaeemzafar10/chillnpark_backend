import express from 'express';
import  {userProfiles , editProfile , changePassword }  from '../../controllers/user/userAuthController';
import { validateToken , verifyUserToken } from '../../helper'
import { userImage } from '../../helper/image'
const userProtectedRoutes = express.Router();


userProtectedRoutes.get('/profile', validateToken , verifyUserToken , userProfiles);
userProtectedRoutes.put('/edit', userImage , validateToken , verifyUserToken , editProfile);
userProtectedRoutes.put('/changepassword', validateToken , verifyUserToken , changePassword);



export {
    userProtectedRoutes
}