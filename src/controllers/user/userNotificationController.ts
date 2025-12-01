import express,{Request , Response} from 'express';
import { 
    getAllNotifications
} from '../../services/notification';
import { ApiResponse } from '../../helper'

export const userNotifications = async (req: Request, res: Response) => {
    const limit = req.query.limit ? parseInt(req.query.limit as string, 10) : 10;
    const page = req.query.page ? parseInt(req.query.page as string, 10) : 1;
    let role : string = 'employee';
try{
    const newNotifications = await getAllNotifications(limit , page , undefined, undefined, undefined, role);
    
    res.status(201).json(ApiResponse({newNotifications}, true ,'Notifications retrieved successfully'));
}catch(err){
    res.status(500).json(ApiResponse({} , false , 'An error occurred while processing your request'));
}
}