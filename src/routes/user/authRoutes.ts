import express from 'express';
import  {
    createUser ,
    loginUser, 
    forgetPassword , 
    verifyCode , 
    resetPassword , 
    getUsers , 
    updatedUser,DeletedUser 
}  from '../../controllers/user/userAuthController';
import { validate } from '../../validation/middleware/userMiddleware';
import { 
    reset_password_validation, 
    otp_validation, 
    user_forget_validation, 
    user_login_validation, 
    user_register_validation 
} from '../../validation/validator/userValidator';

const userAuthRoutes = express.Router();

userAuthRoutes.post('/create', validate(user_register_validation) , createUser);
userAuthRoutes.post('/login',  loginUser);
userAuthRoutes.post('/forget', validate(user_forget_validation) , forgetPassword);
userAuthRoutes.post('/verify' , validate(otp_validation) , verifyCode );
userAuthRoutes.post('/reset', validate(reset_password_validation) , resetPassword);


userAuthRoutes.get('/get', getUsers)
userAuthRoutes.put('/update/:id', updatedUser)
userAuthRoutes.delete('/delete/:id', DeletedUser)



export {
    userAuthRoutes
}