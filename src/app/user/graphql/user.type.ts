import {GraphQLBoolean, GraphQLID, GraphQLInt, GraphQLObjectType, GraphQLString} from "graphql/type/index";
import {GQLPostType} from "../../post/graphql/post.type";


export const GQLUserType = new GraphQLObjectType({
    name:"userquery",
    fields :{
        id : {type:GraphQLID,resolve:function(parent:any){
            return parent._id;
            }},
        username : {type:GraphQLString},
        email : {type:GraphQLString},
        password : {type:GraphQLString},
        isVerified : {type:GraphQLBoolean},
        age : {type:GraphQLInt}
    }
})