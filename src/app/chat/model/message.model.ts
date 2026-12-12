import { model, Schema } from "mongoose";
import { IMessage, OnModel } from "../interface/message.interface";


const schema = new Schema<IMessage>(
    {
        text:{type:String , required:true},
        from:{type:Schema.Types.ObjectId,ref:"User", required:true},
        to:{type:Schema.Types.ObjectId,ref:"onModel", required:true},
        onModel:{type:String,required:true,enum:OnModel}
    },
    {
        timestamps:true,
    }
);
export const messageSchema = model<IMessage>('messageSchema',schema)