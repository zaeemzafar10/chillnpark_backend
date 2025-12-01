import express,{Request , Response} from 'express';
import { ApiResponse} from '../../helper';
import  queryModel  from '../../models/query';
import { 
    
  created ,  getAll , findQuery , findContent , updateContents
   
} from '../../services/content';


const createContent = async (req : Request, res : Response): Promise<void> => {
    const { title, desc } = req.body;
try{
    let contentChecked = await findContent({title});
    if(contentChecked && contentChecked.length > 0){
        res.status(400).json(ApiResponse({} , false , 'Content already exists'));
        return;
    }
    const data = { 
        title, 
        desc,
    };
    const content = await created(data);
    res.status(201).json(ApiResponse({content} , true , 'Content created successfully'));
}catch(err){
    res.status(500).json(ApiResponse({} , false , 'Content not created successfully'));
}
}

const getQuery = async (req : Request, res : Response): Promise<void> => {
try{
   
    const limit = parseInt(req.query.limit as string) || 10;
    const page = parseInt(req.query.page as string) || 1;

    const query = await getAll(limit , page);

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

interface updateObjs {
    title : string , 
    desc : string 
}

const updateContent = async (req:Request , res : Response) : Promise<void> => {
    const {title , desc  } = req.body
    const { id } = req.params;
try{

     const updateObj: Partial<updateObjs> = {};

        if(title) updateObj.title = title
        if(desc)  updateObj.desc = desc
        

    const content = await updateContents( {_id : id} , updateObj , {new: true});

    res.status(201).json(ApiResponse({content} , true , 'Content updated successfully'));

}catch(error){
 res.status(500).json(ApiResponse({} , false , 'Content not updated successfully'));
}
}

export {
 createContent , getQuery  , getQueryById , updateContent
}