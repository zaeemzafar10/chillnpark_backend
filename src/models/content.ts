import { model , Schema , Document } from 'mongoose'

export interface ContentDocument extends Document {
    title: string;
    desc: string;
}

const contentSchema = new Schema<ContentDocument>({
    title: { type: String,required: true},
    desc: { type: String,required: true}
    },
    { timestamps: true }
)


const contentModel = model<ContentDocument>('content', contentSchema);
export default contentModel;