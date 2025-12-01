
import express from 'express';
import  {getUsers , getVendorById , changeUserStatus , createEmployee,deleteUsers}  from '../../controllers/admin/adminUserController';
import { validateToken , verifyAdminToken } from '../../helper'
import { userImage } from '../../helper/image'

import { validate } from '../../validation/middleware/userMiddleware';
import { 
    user_register_validation 
} from '../../validation/validator/userValidator';

const adminUserRoutes = express.Router();


adminUserRoutes.get('/get', validateToken , verifyAdminToken , getUsers);
adminUserRoutes.get('/get/:id', validateToken , verifyAdminToken , getVendorById);
adminUserRoutes.put('/status/:id', validateToken , verifyAdminToken , changeUserStatus);
adminUserRoutes.delete('/delete/:id', validateToken , verifyAdminToken , deleteUsers);
adminUserRoutes.post('/create', validate(user_register_validation)  , validateToken , verifyAdminToken , createEmployee);

export {
    adminUserRoutes
}