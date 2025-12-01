import express,{Request , Response} from 'express';
import { 
    created
} from '../../services/query';
import { ApiResponse } from '../../helper'

export const userQuery = async (req: Request, res: Response) => {
try{
    const { name, email, phoneNo, message , subject } = req.body;
    const data = {
        name,
        email,
        phoneNo,
        message,
        subject
    };
    
    const newQuery = await created(data);
    
    res.status(201).json(ApiResponse({newQuery}, true ,'User query created successfully'));
}catch(err){
    res.status(500).json(ApiResponse({} , false , 'An error occurred while processing your request'));
}
}