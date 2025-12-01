import { FilterQuery , UpdateQuery , QueryOptions , InferSchemaType } from 'mongoose'
import deviceModel , {DeviceDocument } from '../models/devices'


export function createdDevice (data : InferSchemaType<DeviceDocument>){
    return  deviceModel.create(data);
}

export function findDevice (query: FilterQuery<DeviceDocument>){
    const { user , id } = query; 
    if(user){
        return deviceModel.findOne({user : user});
    }
    if(id){
        return deviceModel.findOne({_id : id});
    }
    
}

export function getAllUsers (role : string , limit : number, page : number , search?: string , fromDate?: string, toDate?: string , status?: string ){
    const skip = (page - 1) * limit;

    if(fromDate && toDate){

        const from = new Date(fromDate);
        const to = new Date(toDate);
        to.setHours(23, 59, 59, 999);
        return deviceModel.find(
            {
                role, 
                createdAt: { $gte: new Date(from), $lte: new Date(to) }
            })
            .select('name email phoneNo createdAt status role image')
            .limit(limit)
            .skip(skip)
            .sort({createdAt : -1});
    }else if(search){
        return deviceModel.find(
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
        return deviceModel.find({role}).select('name email phoneNo createdAt status role image').limit(limit).skip(skip).sort({createdAt : -1});
    }
}

export function updateDevice (
    query : FilterQuery<DeviceDocument>, 
    update : UpdateQuery<DeviceDocument>, 
    options : QueryOptions
){
    const { _id } = query;
    if (_id) {
        return deviceModel.findByIdAndUpdate(_id, update, options);
    }
    return deviceModel.findOneAndUpdate(query, update, options);  
}

export function deleteUser (
    query : FilterQuery<DeviceDocument>
){
    const { _id } = query;
    return deviceModel.findByIdAndDelete({_id : _id});
}