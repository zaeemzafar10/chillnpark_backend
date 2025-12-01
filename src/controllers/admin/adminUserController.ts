import express,{Request , Response} from 'express';
import { ApiResponse} from '../../helper';
import  userModel  from '../../models/user';
import { 
    
   created, getAllUsers , findUser , updateUser , deleteUser
   
} from '../../services/user';



const getUsers = async (req : Request, res : Response): Promise<void> => {
try{
    const role = (req as any).role || 'employee';
    const limit = parseInt(req.query.limit as string) || 200;
    const page = parseInt(req.query.page as string) || 1;
    const search = req.query.search as string || '';
    const fromDate = req.query.fromDate as string || '';
    const toDate = req.query.toDate as string || '';

    const users = await getAllUsers(role , limit , page , search,fromDate, toDate);

    let usersTotal = await userModel.countDocuments({role: role})

     res.status(200).json(ApiResponse({users} , true , 'Users fetched successfully',usersTotal));
}
catch(err){
    res.status(500).json({message: 'Users not found'});
}
}

const getVendorById = async (req : Request, res : Response) : Promise<void> => {
    const { id } = req.params;
    try{
        const vendor = await findUser({id: id });
        const [user] = vendor;

        const { hashed_password, salt, __v, ...others } = user.toObject()

        if(!user)  res.status(404).json(ApiResponse({ } , false , 'Users not found'))
        res.status(200).json(ApiResponse({others} , true , 'Users fetched successfully'));
    }
    catch(err){
        res.status(500).json(ApiResponse({ } , false , 'Users not fetched successfully'));
    }
}

const changeUserStatus = async (req : Request, res : Response) : Promise<void> => {
    const { id } = req.params;
    const { status } = req.body;

    try{
        let user : any = await findUser({id: id });

        if(!user)  res.status(404).json(ApiResponse({} , false , 'User not found'));

        const data = {
            status: status
        }

        user = await updateUser({_id : id } , data as any, { new: true });

        res.status(200).json(ApiResponse({user} , true , 'User status changed successfully'));
    }
    catch(err){
        res.status(500).json(ApiResponse({} , false , 'User status not changed successfully'));
    }
}

const deleteUsers = async (req : Request, res : Response) : Promise<void> => {
    const { id } = req.params;
    try{
        let user : any = await findUser({id: id });
        if(!user)  res.status(404).json(ApiResponse({} , false , 'User not found'));
        await deleteUser({_id : id } );
        res.status(200).json(ApiResponse({} , true , 'User deleted successfully'));
    }
    catch(err){
        res.status(500).json(ApiResponse({} , false , 'User not deleted successfully'));
    }
}

const createEmployee = async (req : Request, res : Response) : Promise<void> => {
    const { name, email, phoneNo ,password, role } = req.body;

    try{
        const checkedUser = await findUser({email})

        if(checkedUser && checkedUser.length > 0) {
             res.status(400).json(ApiResponse({} , false , 'Employee already exists'));
             return
        }

        const data = {
            name,
            email,
            password,
            role:  'employee',
            phoneNo,
            image : req.file ? req.file.path : '',
        }
        
        const user = await created(data)

        res.status(201).json(ApiResponse(user , true , 'Employee created successfully'));
    }
    catch(err){
        console.log(err);
        
        res.status(500).json(ApiResponse({} , false , 'Employee not created successfully'));
    }
}

export {
  getUsers  , getVendorById , changeUserStatus , createEmployee,deleteUsers
}