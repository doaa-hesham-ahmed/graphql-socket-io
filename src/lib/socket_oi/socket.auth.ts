import {ExtendedError, Socket} from "socket.io";
import {env} from "../config/env";
import jwt from "jsonwebtoken";
export const socketAuth = ((socket:Socket, next:(err?:ExtendedError | undefined)=> void)=>{
    //socket any problem call next and send to fE this the mechanism of socket
    try {
        const token = socket.handshake.auth.token;
        if(!token) return next(new Error("unauthorization"));
        const payload = jwt.verify(token,env.jwt.accessScret);
        socket.data.user = payload;
        next();
    }catch (error) {
        next(new Error("unauthorizted"));
    }
});