import { FilterQuery , UpdateQuery , QueryOptions , InferSchemaType } from 'mongoose'
import userModel , {UserDocument } from '../models/user'


export function created (data : InferSchemaType<UserDocument>){
    return  userModel.create(data);
}



export function findUser (query: FilterQuery<UserDocument>){
    const { email , id , role } = query; 
    if(email){
        return userModel.find({email : email});
    }else if(email && role){
        return userModel.find({'$and': [{email : email},{role: role}]});
    }
    else{
        return userModel.find({_id : id});
    }
    
}

export function getAllUsers (role : string , limit : number, page : number , search?: string , fromDate?: string, toDate?: string , status?: string ){
    const skip = (page - 1) * limit;

    if(fromDate && toDate){

        const from = new Date(fromDate);
        const to = new Date(toDate);
        to.setHours(23, 59, 59, 999);
        return userModel.find(
            {
                role, 
                createdAt: { $gte: new Date(from), $lte: new Date(to) }
            })
            .select('name email phoneNo createdAt status role image')
            .limit(limit)
            .skip(skip)
            .sort({createdAt : -1});
    }else if(search){
        return userModel.find(
            {
                role, 
                '$or':
                [
                    { name: { $regex: search , $options: 'i' }},
                    {email: { $regex: search , $options: 'i'}}
                ]
            })
            .select('name email phoneNo createdAt status role image')
            .limit(limit)
            .skip(skip)
            .sort({createdAt : -1});
    }else{
        return userModel.find({role}).select('name email phoneNo createdAt status role image').limit(limit).skip(skip).sort({createdAt : -1});
    }
}

export function updateUser (
    query : FilterQuery<UserDocument>, 
    update : UpdateQuery<UserDocument>, 
    options : QueryOptions
){
    const { _id } = query;
   return userModel.findByIdAndUpdate({_id : _id } , update, options);  
}

export function deleteUser (
    query : FilterQuery<UserDocument>
){
    const { _id } = query;
    return userModel.findByIdAndDelete({_id : _id});
}