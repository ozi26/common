import { Document, Model } from 'mongoose';

export interface UserDoc extends Document {
    name: string;
    email: string;
    password: string;
}

export interface UserModel extends Model<UserDoc> {
    findByEmail(email: string): Promise<UserDoc>;
}

