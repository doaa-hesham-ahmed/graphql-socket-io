import crypto from "crypto";
import { inject, injectable } from "tsyringe";
import { TOKENS } from "../../../lib/di/token";
import { assertValidObjectId } from "../../../lib/validation/validate";
import { userNotExist } from "../../user/error";
import { IUser } from "../../user/interface/user.interface";
import { FriendListRepository } from "../../user/repository/friend.repository";
import { UserRepository } from "../../user/repository/user.repository";
import { AddUserToGroupDto, CreateGroupDto, DeleteGroupDto, LeaveGroupDto, RemoveUserFromGroupDto } from "../dto/chat.dto";
import {
    cannotRemoveLastAdmin,
    groupNotFound,
    invalidGroupId,
    invalidUserId,
    unauthorizedGroupAction,
    userAlreadyInGroup,
    userNotInGroup,
} from "../error";
import { GroupDocument, GroupRepository } from "../repository/group.repository";
import { MessageRepository } from "../repository/message.repository";

@injectable()
export class ChatService {
    constructor(
        @inject(TOKENS.GroupRespository) private readonly groupRespository: GroupRepository,
        @inject(TOKENS.FriendListRepository) private readonly friendListRepository: FriendListRepository,
        @inject(TOKENS.UserRepository) private readonly userRepository: UserRepository,
        @inject(TOKENS.MessageRespository) private readonly messageRepository: MessageRepository
    ) {}

    private async getAdminOwnedGroup(groupId: string, adminId: string): Promise<GroupDocument> {
        assertValidObjectId(groupId, invalidGroupId);
        const group = await this.groupRespository.findById(groupId);
        if (!group) throw groupNotFound;

        const isAdmin = group.admins.some((id) => id.toString() === adminId);
        if (!isAdmin) throw unauthorizedGroupAction;

        return group;
    }

    createGroup = async (userId: string, creatGroupDto: CreateGroupDto) => {
        const users = Array.from(new Set([...(creatGroupDto.users ?? []).map(String), userId]));
        const group = await this.groupRespository.create({
            name: creatGroupDto.name,
            users,
            admins: [userId],
            roomId: crypto.randomUUID(),
        });
        return group;
    };

    getGroup = async (userId: string) => {
        const groups = await this.groupRespository.find({
            users: { $in: [userId] },
        });
        return groups;
    };

    addUserToGroup = async ( adminId: string,dto: AddUserToGroupDto): Promise<GroupDocument> => {
        assertValidObjectId(dto?.userId, invalidUserId);
        const group = await this.getAdminOwnedGroup(dto?.groupId, adminId);

        const targetUser = await this.userRepository.findById(dto.userId);
        if (!targetUser) throw userNotExist;

        const alreadyMember = group.users.some((id) => id.toString() === dto.userId);
        if (alreadyMember) throw userAlreadyInGroup;

        const updatedGroup = await this.groupRespository.addUser(dto.groupId, dto.userId);
        if (!updatedGroup) throw groupNotFound;
        return updatedGroup;
    };

    removeUserFromGroup = async (adminId: string,dto: RemoveUserFromGroupDto): Promise<GroupDocument> => {
        assertValidObjectId(dto?.userId, invalidUserId);
        const group = await this.getAdminOwnedGroup(dto?.groupId, adminId);

        const isMember = group.users.some((id) => id.toString() === dto.userId);
        if (!isMember) throw userNotInGroup;

        const isTargetAdmin = group.admins.some((id) => id.toString() === dto.userId);
        if (isTargetAdmin && group.admins.length <= 1) {
            throw cannotRemoveLastAdmin;
        }

        const updatedGroup = await this.groupRespository.removeUser(dto.groupId, dto.userId);
        if (!updatedGroup) throw groupNotFound;
        return updatedGroup;
    };

    deleteGroup = async (adminId: string, dto: DeleteGroupDto): Promise<void> => {
        await this.getAdminOwnedGroup(dto?.groupId, adminId);
        await this.groupRespository.deleteById(dto.groupId);
        await this.messageRepository.deleteByGroupId(dto.groupId);
    };

    leaveGroup = async (userId: string, dto: LeaveGroupDto): Promise<GroupDocument> => {
        assertValidObjectId(dto?.groupId, invalidGroupId);
        const group = await this.groupRespository.findById(dto.groupId);
        if (!group) throw groupNotFound;

        const isMember = group.users.some((id) => id.toString() === userId);
        if (!isMember) throw userNotInGroup;

        const isAdmin = group.admins.some((id) => id.toString() === userId);
        if (isAdmin && group.admins.length <= 1) {
            throw cannotRemoveLastAdmin;
        }

        const updatedGroup = await this.groupRespository.removeUser(dto.groupId, userId);
        if (!updatedGroup) throw groupNotFound;
        return updatedGroup;
    };

    getFriends = async (userId: string) => {
        const friends = await this.friendListRepository.find(
            {
                $or: [{ userId: userId }, { friendId: userId }],
            },
            { populate: [{ path: "userId", select: "-password" }, { path: "friendId", select: "-password" }] }
        );
        friends.map((f) => {
            if ((f.userId as unknown as IUser & { _id: { toString(): string } })._id.toString() !== userId) {
                const { userId: _u, ...rest } = f;
                return { ...rest, friend: rest.friendId, friendId: undefined };
            }
            if ((f.friendId as unknown as IUser & { _id: { toString(): string } })._id.toString() !== userId) {
                const { friendId: _f, ...rest } = f;
                return { ...rest, friend: rest.userId, userId: undefined };
            }
        });
        return friends;
    };
}
