import { NextFunction, Request, Response } from "express";
import { inject, injectable } from "tsyringe";
import { getAuthUserId } from "../../../lib/auth/guard";
import { TOKENS } from "../../../lib/di/token";
import {
    AddUserToGroupDto,
    CreateGroupDto,
    DeleteGroupDto,
    LeaveGroupDto,
    RemoveUserFromGroupDto,
} from "../dto/chat.dto";
import { ChatService } from "../service/chat.service";

@injectable()
export class ChatController {
    constructor(@inject(TOKENS.ChatService) private readonly chatService: ChatService) {}

    createGroup = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const userId = getAuthUserId(req);
            const group = await this.chatService.createGroup(userId, req.body as CreateGroupDto);

            res.status(201).json({
                message: "Group Created Successfully",
                success: true,
                data: { group },
            });
        } catch (error) {
            next(error);
        }
    };

    getGroup = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const userId = getAuthUserId(req);
            const groups = await this.chatService.getGroup(userId);

            res.status(200).json({
                message: "OK",
                success: true,
                data: { groups },
            });
        } catch (error) {
            next(error);
        }
    };

    addUserToGroup = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const adminId = getAuthUserId(req);
            const group = await this.chatService.addUserToGroup(
                adminId,
                req.body as AddUserToGroupDto
            );

            res.status(200).json({
                message: "User added to group successfully",
                success: true,
                data: { group },
            });
        } catch (error) {
            next(error);
        }
    };

    removeUserFromGroup = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const adminId = getAuthUserId(req);
            const group = await this.chatService.removeUserFromGroup(
                adminId,
                req.body as RemoveUserFromGroupDto
            );

            res.status(200).json({
                message: "User removed from group successfully",
                success: true,
                data: { group },
            });
        } catch (error) {
            next(error);
        }
    };

    deleteGroup = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const adminId = getAuthUserId(req);
            await this.chatService.deleteGroup(adminId, req.body as DeleteGroupDto);

            res.status(200).json({
                message: "Group deleted successfully",
                success: true,
            });
        } catch (error) {
            next(error);
        }
    };

    leaveGroup = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const userId = getAuthUserId(req);
            const group = await this.chatService.leaveGroup(userId, req.body as LeaveGroupDto);

            res.status(200).json({
                message: "Left group successfully",
                success: true,
                data: { group },
            });
        } catch (error) {
            next(error);
        }
    };

    getFriends = async (req: Request, res: Response, next: NextFunction) => {
        try {
            const userId = getAuthUserId(req);
            const friends = await this.chatService.getFriends(userId);

            res.status(200).json({
                message: "OK",
                success: true,
                data: { friends },
            });
        } catch (error) {
            next(error);
        }
    };
}
