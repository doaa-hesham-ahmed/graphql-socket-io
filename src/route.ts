import {Router} from 'express';
import {authRouter} from "./app/auth/route";
import {postRouter} from "./app/post/route";
import {commentRouter} from "./app/comment/route";
import { userRouter } from './app/user/route';
import {GQLHandler} from "./graphql";
import {chatRouter} from "./app/chat/route";


export const router = Router();

router.use('/auth', authRouter);
router.use ('/user',userRouter);
router.use('/comment', commentRouter);
router.use('/post', postRouter);
router.use('/chat', chatRouter);
router.all('/graphql',GQLHandler)