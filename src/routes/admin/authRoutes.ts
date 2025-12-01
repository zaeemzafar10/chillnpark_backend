import express from 'express';
import  {createUser , getUsers , updatedUser,DeletedUser , loginUser , forgetPassword , verifyCode , resetPassword }  from '../../controllers/admin/adminAuthController';

import { validate } from '../../validation/middleware/userMiddleware';
import { 
    reset_password_validation, 
    otp_validation, 
    user_forget_validation, 
    user_login_validation, 
    user_register_validation 
} from '../../validation/validator/userValidator';

const adminAuthRoutes = express.Router();

adminAuthRoutes.post('/create', validate(user_register_validation) , createUser);
adminAuthRoutes.post('/login', validate(user_login_validation) , loginUser);
adminAuthRoutes.post('/forget', validate(user_forget_validation) , forgetPassword);
adminAuthRoutes.post('/verify' , validate(otp_validation) , verifyCode );
adminAuthRoutes.post('/reset', validate(reset_password_validation) , resetPassword);


adminAuthRoutes.get('/get', getUsers)
adminAuthRoutes.put('/update/:id', updatedUser)
adminAuthRoutes.delete('/delete/:id', DeletedUser)



export {
    adminAuthRoutes
}