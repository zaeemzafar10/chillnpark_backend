import mongoose, { model , Schema , Document } from 'mongoose'

export interface DeviceDocument extends Document {
    user: mongoose.Schema.Types.ObjectId;
    deviceToken: string;
    deviceType: 'android' | 'ios' | 'web';
}

const deviceSchema = new Schema<DeviceDocument>({
    user: { type: mongoose.Schema.Types.ObjectId, ref: "user" , required: true },
    deviceToken: { type: String, default: null},
    deviceType: { type: String, enum: ["android", "ios","web"],default: null,},
    },
    { timestamps: true }
)


const deviceModel = model<DeviceDocument>('device', deviceSchema);
export default deviceModel;