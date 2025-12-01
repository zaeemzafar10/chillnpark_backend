import { model , Schema , Document } from 'mongoose'

export interface NotificationDocument extends Document {
    title: string;
    desc: string;
    role: 'employee' | 'all' | 'subadmin';
    type: 'push' | 'alert';
}

const notificationSchema = new Schema<NotificationDocument>({
    title: { type: String,required: true},
    desc: { type: String,required: true},
    role: { type: String, enum: ['employee','subadmin','all']},
    type: { type: String, enum: ['push','alert']},
    },
    { timestamps: true }
)


const notificationModel = model<NotificationDocument>('notification', notificationSchema);
export default notificationModel;