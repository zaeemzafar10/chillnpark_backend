
import express from 'express';
import  {createContent , getQuery  , getQueryById , updateContent }  from '../../controllers/admin/adminContentController';
import { validateToken , verifyAdminToken } from '../../helper'
import { content_validation } from '../../validation/validator/contentValidator'
import { validate } from '../../validation/middleware/userMiddleware';
const adminContentRoutes = express.Router();


adminContentRoutes.post('/create', validate(content_validation) , validateToken , verifyAdminToken , createContent);
adminContentRoutes.get('/get' , validateToken , verifyAdminToken , getQuery);
adminContentRoutes.get('/get/:id', validateToken , verifyAdminToken , getQueryById);
adminContentRoutes.put('/edit/:id', validateToken , verifyAdminToken , updateContent);



export {
    adminContentRoutes
}