import express from 'express';
import {userRoutes} from './user';
import {adminRoutes} from './admin';

const router = express.Router() 

router.use('/employee', userRoutes)
router.use('/admin', adminRoutes)


export {
    router
}