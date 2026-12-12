import { Types } from "mongoose";
import {IUser} from "./user.interface";

export interface IFreiendList{
    userId:string | Types.ObjectId | IUser;
    friendID:string | Types.ObjectId | IUser;
    createdAt?:Date
}