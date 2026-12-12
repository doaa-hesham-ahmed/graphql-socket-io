import { Router } from "express";
import { authGuard } from "../../lib/auth/guard";
import container from "../../lib/di/container";
import { TOKENS } from "../../lib/di/token";
import { ChatController } from "./controller/chat.controller";

const chatController: ChatController = container.resolve(TOKENS.ChatController);
export const chatRouter = Router();

chatRouter.post("/group", authGuard, chatController.createGroup);
chatRouter.get("/groups", authGuard, chatController.getGroup);
chatRouter.delete("/group", authGuard, chatController.deleteGroup);
chatRouter.post("/group/add-user", authGuard, chatController.addUserToGroup);
chatRouter.delete("/group/delete-user", authGuard, chatController.removeUserFromGroup);
chatRouter.delete("/group/leave", authGuard, chatController.leaveGroup);

