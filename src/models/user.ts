import mongoose, { model , Schema , Document } from 'mongoose';
import mongoosePaginate from 'mongoose-paginate-v2';
import aggregatePaginate from 'mongoose-aggregate-paginate-v2';
import { v4 as uuidv4 } from 'uuid';
import crypto from 'crypto';

export interface UserDocument extends Document {
    name: string;
    email: string;
    _password?: string;
    salt: string;
    hashed_password: string;
    DOB : string;
    _id: mongoose.Types.ObjectId;
    phoneNo : string;
    image: string;
    devices: mongoose.Schema.Types.ObjectId[];
    role: 'user' | 'admin';
    status : 'active' | 'Inactive';
    encryptPassword(password: string): string;
    authenticate(plainText: string): boolean;
}



const userSchema = new Schema<UserDocument>({
    name: { type: String,required: true},
    email: { type: String,required: true, lowercase: true, trim: true},
    phoneNo: { type: String,required: true,},
    hashed_password: {type: String,required: true},
    salt: { type: String, required: true },
    DOB:{type: String},
    image:{type: String,},
    role:{type: String,default: 'user',enum: ['user', 'admin']},
    status:{type: String,default: 'active',enum: ['active', 'Inactive']},
    devices:[{
      type: mongoose.Schema.Types.ObjectId,
      ref : 'device',
       required: function (this: any) {
          return this.role === "employee";
        },
      }],
   
    },
    { timestamps: true }
)

// userSchema.pre('save', function (next) {
//   if (this.role !== 'user') {
//     this.subscription = null;
//   }

//   if(this.role !== 'vendor'){
//     this.vendorid = null
//   }
//   next();
// });
    userSchema
    .virtual('password')
    .set(function (this: UserDocument, password: string) {
        this._password = password;
        this.salt = uuidv4();
        this.hashed_password = this.encryptPassword(password);
    })
    .get(function (this: UserDocument) {
        return this._password;
    });

    userSchema
    .methods
    .encryptPassword = function (
    this: UserDocument,
    password: string
    ): string {
    if (!password) return '';
    try {
        return crypto.createHmac('sha1', this.salt).update(password).digest('hex');
    } catch (err) {
        console.error(err);
        return '';
    }
    };

    userSchema
    .methods
    .authenticate = function (
        this: UserDocument,
        plainText: string
        ): boolean {
        return this.encryptPassword(plainText) === this.hashed_password;
        };

    // userSchema.index({ location: '2dsphere' });
    userSchema.plugin(mongoosePaginate);
    userSchema.plugin(aggregatePaginate);

    const userModel = model<UserDocument>('user', userSchema);
    export default userModel;