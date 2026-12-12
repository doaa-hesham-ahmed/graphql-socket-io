import { AppError } from "../../lib/error/error";

export const groupNotFound = new AppError("Group not found", 404);
export const invalidGroupId = new AppError("Invalid group ID", 400);
export const invalidUserId = new AppError("Invalid user ID", 400);
export const unauthorizedGroupAction = new AppError("Only group admins can perform this action", 403);
export const userAlreadyInGroup = new AppError("User is already in the group", 409);
export const userNotInGroup = new AppError("User is not a member of the group", 404);
export const cannotRemoveLastAdmin = new AppError("Cannot remove the only remaining group admin", 400);
