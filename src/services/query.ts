import { InferSchemaType , FilterQuery } from 'mongoose'
import queryModel , {QueryDocument } from '../models/query'

export function created (data : InferSchemaType<QueryDocument>){
    return  queryModel.create(data);
}


export function getAll (limit : number, page : number , fromDate : string , toDate : string){
    const skip = (page - 1) * limit;
    if(fromDate && toDate){
        const from = new Date(fromDate);
        from.setHours(0, 0, 0, 0); // start of the day

        const to = new Date(toDate);
        to.setHours(23, 59, 59, 999); // end of the day
        return queryModel.find({
            createdAt: {
                $gte: from,
                $lte: to
            }
        }).limit(limit).skip(skip).sort({createdAt : -1});
    }
    return queryModel.find().limit(limit).skip(skip).sort({createdAt : -1});
}

export function findQuery (query: FilterQuery<QueryDocument>){
    const { id } = query; 
    return queryModel.find({_id : id})
}
