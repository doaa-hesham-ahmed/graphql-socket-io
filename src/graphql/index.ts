import {GraphQLNonNull, GraphQLObjectType, GraphQLSchema} from "graphql/type";
import {createHandler} from "graphql-http/lib/use/express";
import {GQLUserType} from "../app/user/graphql/user.type";
import {UserResolve} from "../app/user/graphql/user.resolve";
import {GraphQLBoolean, GraphQLID, GraphQLString} from "graphql/type/index";
import {addPostResolver, deletePostResolver, updatePostResolver} from "../app/post/graphql/post.resolve";
import {GQLPostResponse} from "../app/post/graphql/post.type";

const query = new GraphQLObjectType({
    name:"Rootquery",
    fields:{
        user:{
            type:GQLUserType,
            args:{id:{type:GraphQLString}},
            resolve: UserResolve
        }
    }
})
const mutation = new GraphQLObjectType({
    name:"Rootmutation",
    fields:{
        addPost:{
            type:GQLPostResponse,
            args:{content:{type:new GraphQLNonNull(GraphQLString)},allowsComments:{type:GraphQLBoolean}},
            resolve:addPostResolver,
        },
        deletePost:{
            type:GQLPostResponse,
            args:{postId:{type:new GraphQLNonNull(GraphQLID)}},
            resolve:deletePostResolver,
        },
        updatePost:{
            type:GQLPostResponse,
            args:{postId:{type:new GraphQLNonNull(GraphQLID)},allowsComments:{type:GraphQLBoolean}},
            resolve:updatePostResolver,
        }
    }
})
const schema = new GraphQLSchema({
    query:query,
    mutation:mutation

});
export const GQLHandler = createHandler({
    schema,
    context: (req: any) => {
      return {
          headers:req.headers
    }}
});
