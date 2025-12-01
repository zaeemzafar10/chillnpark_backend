import { FilterQuery } from 'mongoose'
import resetModel , {ResetDocument } from '../models/reset'


export async function createReset({ email, code }: { email: string, code: string }) {
    // Delete any existing reset record for this email
    await resetModel.deleteOne({ email });

    // Create a new reset record with the current timestamp
    return resetModel.create({ email, code });
}

export async function findReset(query: FilterQuery<ResetDocument>) {
    const { email , code } = query; 
    let data = await resetModel.findOne({email , code});
    if(!data) return false;
    return await resetModel.deleteOne({email})
}