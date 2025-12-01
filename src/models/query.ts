import { model , Schema , Document } from 'mongoose'

export interface QueryDocument extends Document {
    name: string;
    email: string;
    phoneNo: string;
    subject: string;
    message: string;
}

const querySchema = new Schema<QueryDocument>({
    name: { type: String,required: true},
    email: { type: String,required: true},
    phoneNo: { type: String,required: true},
    subject: { type: String,required: true},
    message: { type: String,required: true,}
    },
    { timestamps: true }
)


const queryModel = model<QueryDocument>('query', querySchema);
export default queryModel;