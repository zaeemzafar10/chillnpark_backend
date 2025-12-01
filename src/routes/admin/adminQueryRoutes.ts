
import express from 'express';
import  {getQuery , getQueryById }  from '../../controllers/admin/adminQueryController';
import { validateToken , verifyAdminToken } from '../../helper'
import { userImage } from '../../helper/image'

const adminQueryRoutes = express.Router();


adminQueryRoutes.get('/get', validateToken , verifyAdminToken , getQuery);
adminQueryRoutes.get('/get/:id', validateToken , verifyAdminToken , getQueryById);



export {
    adminQueryRoutes
}