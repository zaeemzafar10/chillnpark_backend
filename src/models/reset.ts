import { model , Schema , Document } from 'mongoose'

export interface ResetDocument extends Document {
    email: string;
    code: string;
}

const resetSchema = new Schema<ResetDocument>({
    email: { type: String,required: true , unique: true,},
    code: { type: String,required: true,}
    },
    { timestamps: true }
)


const resetModel = model<ResetDocument>('reset', resetSchema);
export default resetModel;