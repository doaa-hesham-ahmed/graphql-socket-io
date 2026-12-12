import { Types } from "mongoose";

export interface CreateGroupDto {
    name: string;
    users?: (string | Types.ObjectId)[];
    admin?: (string | Types.ObjectId)[];
}

export interface AddUserToGroupDto {
    groupId: string;
    userId: string;
}

export interface RemoveUserFromGroupDto {
    groupId: string;
    userId: string;
}

export interface DeleteGroupDto {
    groupId: string;
}

export interface LeaveGroupDto {
    groupId: string;
}
