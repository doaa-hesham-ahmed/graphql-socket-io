import {GraphQLBoolean, GraphQLID, GraphQLObjectType, GraphQLString} from "graphql/type/index";
import {GQLUserType} from "../../user/graphql/user.type";

export const GQLPostType = new GraphQLObjectType({
    name:"postquery",
    fields:{
        id:{type:GraphQLID},
        content:{type:GraphQLString},
        allowsComments:{type:GraphQLBoolean},
        user:{type:GQLUserType}
    }
})

export const GQLPostResponse = new GraphQLObjectType({
    name:"postResponse",
    fields:{
        message:{type:GraphQLString},
        success:{type:GraphQLBoolean},
        data:{type:GQLPostType},
    }
})