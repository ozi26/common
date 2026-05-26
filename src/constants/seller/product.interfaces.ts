import mongoose from "mongoose";
import { UserDoc } from "../auth/user.interfaces";


export interface ProductDoc extends mongoose.Document {
    user: UserDoc |string;
    userId: mongoose.Types.ObjectId;
    title: string;
    price: number;
    images: { src: string }[];
    
}

export interface ProductModel extends mongoose.Model<ProductDoc> {}