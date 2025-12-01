import express from 'express';
import  {userQuery }  from '../../controllers/user/userQueryController';
import { validateToken , verifyUserToken } from '../../helper'
import { validate } from '../../validation/middleware/userMiddleware'
import {  query_validation } from '../../validation/validator/queryValidator'

const userQueryRoutes = express.Router();

userQueryRoutes.post('/create', validate(query_validation) , validateToken , verifyUserToken , userQuery);



export {
    userQueryRoutes
}