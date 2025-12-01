import { InferSchemaType , FilterQuery , UpdateQuery , QueryOptions} from 'mongoose'
import contentModel , {ContentDocument } from '../models/content'

export function created (data : InferSchemaType<ContentDocument>){
    return  contentModel.create(data);
}

export function findContent (query: FilterQuery<ContentDocument>){
    const { title } = query; 
    return contentModel.find({title : title});
}

export function getAll (limit : number, page : number){
    const skip = (page - 1) * limit;
    return contentModel.find().limit(limit).skip(skip).sort({createdAt : -1});
}

export function findQuery (query: FilterQuery<ContentDocument>){
    const { id } = query; 
    return contentModel.find({_id : id})
}

export function updateContents (
    query : FilterQuery<ContentDocument>, 
    update : UpdateQuery<ContentDocument>, 
    options : QueryOptions
){
    const { _id } = query;
   return contentModel.findByIdAndUpdate({_id : _id } , update, options);  
}
