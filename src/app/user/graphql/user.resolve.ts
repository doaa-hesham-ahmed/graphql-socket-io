import userRepository from "../repository/user.repository";
import {userNotExist} from "../error";

export const UserResolve = async function(parent:any , args:{ id:string}){
   const userId = args.id;
    const user = await userRepository.findOne({_id:userId});
    if(!user) throw userNotExist;
    return user;
}