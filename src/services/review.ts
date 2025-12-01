import { FilterQuery , UpdateQuery , QueryOptions , InferSchemaType } from 'mongoose'
import reviewModel , {ReviewDocument } from '../models/review'


export function created (data : InferSchemaType<ReviewDocument>){
    return  reviewModel.create(data);
}