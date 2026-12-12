import { DeleteResult } from "mongoose";
import { injectable } from "tsyringe";
import { AbstractRepository } from "../../../lib/db/abstract.repository";
import { IMessage, OnModel } from "../interface/message.interface";
import { messageSchema } from "../model/message.model";

@injectable()
export class MessageRepository extends AbstractRepository<IMessage> {
    constructor() {
        super(messageSchema);
    }

    async deleteByGroupId(groupId: string): Promise<DeleteResult> {
        return this.deleteMany({ to: groupId, onModel: OnModel.Group });
    }
}
