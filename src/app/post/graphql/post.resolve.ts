import {CreatePostDto, UpdatePostDto} from "../dto/post.dto";
import container from "../../../lib/di/container";
import {TOKENS} from "../../../lib/di/token";
import {PostService} from "../service/post.service";
import {graphqlAuthGuard} from "../../../lib/auth/guard";

const postService = container.resolve<PostService>(TOKENS.PostService)
export async function addPostResolver (_parent:any,args:CreatePostDto,context:any){
 try{
     const payment = graphqlAuthGuard(context);
     const post = await postService.createPost(payment.sub as string,args)
     return {message:"Post Created successfully",success:true,data:post};
 }catch (error) {
     throw error
 }
}

export async function deletePostResolver(_parent:any,args:{postId:string},context:any){
    try {
        const payment = graphqlAuthGuard(context);
         await postService.deletePost(args.postId,payment.sub as string)
        return {message:"Post deleted successfully",success:true,data:null};
    }catch (error) {
        throw error;
    }
}

export async function updatePostResolver(_parent:any,args:{postId:string,udatePostDto:UpdatePostDto},context:any){
    try {
      const payment = graphqlAuthGuard(context);
      const updatePost = await postService.updatePost(args.postId,payment.sub as string,args.udatePostDto)
        return {message:"Post Updated successfully",success:true,data:updatePost};
    }catch (error) {
        throw error;
    }
}

