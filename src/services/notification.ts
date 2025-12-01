import { FilterQuery , UpdateQuery , QueryOptions , InferSchemaType } from 'mongoose'
import notificationModel , {NotificationDocument } from '../models/notification'



export function created (data : InferSchemaType<NotificationDocument>){
    return  notificationModel.create(data);
}

export function getAllNotifications (limit : number, page : number,search?: string,fromDate?: string,toDate?: string,role?: string) {
    const skip = (page - 1) * limit;
    if(fromDate && toDate){
        const from = new Date(fromDate);
        const to = new Date(toDate);
        to.setHours(23, 59, 59, 999);
        return notificationModel.find(
            {
                createdAt: { $gte: new Date(from), $lte: new Date(to) }
            })
            .select('title desc role createdAt')
            .limit(limit)
            .skip(skip)
            .sort({createdAt : -1});
    } else if(search){
        return notificationModel.find(
            {
                '$or':
                [
                    { title: { $regex: search, $options: 'i' }},
                    {desc: { $regex: search, $options: 'i' }}
                ]
            })
            .select('title desc role createdAt')
            .limit(limit)
            .skip(skip)
            .sort({createdAt : -1});
    }else if(role){
        return notificationModel.find({role: { $in: ["employee" , "all" ] } }).limit(limit).skip(skip).sort({createdAt: -1});
    }else{
        return notificationModel.find().limit(limit).skip(skip).sort({createdAt: -1});
    }
}

export function getOneNotification(id: string) {
    return notificationModel.findById(id).select('title desc role createdAt');
}