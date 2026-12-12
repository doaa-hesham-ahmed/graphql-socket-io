import { DeleteResult, HydratedDocument } from "mongoose";
import { injectable } from "tsyringe";
import { AbstractRepository } from "../../../lib/db/abstract.repository";
import { IGroup } from "../interface/group.interface";
import { groupSchema } from "../model/group.model";

export type GroupDocument = HydratedDocument<IGroup>;

@injectable()
export class GroupRepository extends AbstractRepository<IGroup> {
    constructor() {
        super(groupSchema);
    }

    async findById(groupId: string): Promise<GroupDocument | null> {
        return this.findOne({ _id: groupId });
    }

    async deleteById(groupId: string): Promise<DeleteResult> {
        return this.delete({ _id: groupId });
    }

    async addUser(groupId: string, userId: string): Promise<GroupDocument | null> {
        return this.update({ _id: groupId }, { $addToSet: { users: userId } });
    }

    async removeUser(groupId: string, userId: string): Promise<GroupDocument | null> {
        return this.update({ _id: groupId }, { $pull: { users: userId, admins: userId } });
    }

}
