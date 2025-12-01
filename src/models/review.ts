import mongoose, { model , Schema , Document } from 'mongoose'

export interface ReviewDocument extends Document {
    desc : string;
    userId : Schema.Types.ObjectId | string;
    dueDate: string;
    customername : string;
    customersign : string;
    type : string;
}

const reviewSchema = new Schema<ReviewDocument>({
    desc: { type: String,required: true},
    userId : { type : Schema.Types.ObjectId , ref : 'user'},
    dueDate: { type: String,required: true},
    customername : { type: String},
    customersign : { type: String},
    type : { type: String , default: 'job' , enum: ['inventory', 'job']}
    },
    { timestamps: true }
)


const reviewModel = model<ReviewDocument>('review', reviewSchema);
export default reviewModel;