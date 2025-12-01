import express,{Request , Response} from 'express';
import { ApiResponse} from '../../helper';
import  queryModel  from '../../models/query';
import { 
    
    getAll , findQuery
   
} from '../../services/query';



const getQuery = async (req : Request, res : Response): Promise<void> => {
try{
   
    const limit = parseInt(req.query.limit as string) || 10;
    const page = parseInt(req.query.page as string) || 1;
    const fromDate = req.query.fromDate as string
    const toDate = req.query.toDate as string
    const query = await getAll(limit , page,fromDate,toDate);

    let queryTotal = await queryModel.countDocuments({})

     res.status(200).json(ApiResponse({query } , true , 'Query fetched successfully',queryTotal));
}
catch(err){
    res.status(500).json({message: 'Query not found'});
}
}

const getQueryById = async (req : Request, res : Response) : Promise<void> => {
    const { id } = req.params;
    try{
        const vendor = await findQuery({id: id });
        const [user] = vendor;
        if(!user)  res.status(404).json(ApiResponse({ } , false , 'Query not found'))
        res.status(200).json(ApiResponse({user} , true , 'Query fetched successfully'));
    }
    catch(err){
        res.status(500).json(ApiResponse({ } , false , 'Query not fetched successfully'));
    }
}

export {
  getQuery  , getQueryById
}