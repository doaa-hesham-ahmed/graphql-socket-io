import { Types } from "mongoose";
import {IUser} from "../../user/interface/user.interface";

export interface IPost {
    content: string;
    userId: Types.ObjectId;
    commentsCount: number;
    reactionsCount: number;
    user:IUser;
    allowsComments: boolean;
    isDeleted: boolean;
}
