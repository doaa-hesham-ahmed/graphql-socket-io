import {Server} from "socket.io";
import {Server as HttpServer} from "node:http";
import {socketAuth} from "./socket.auth";

export function initSocket(httpServer:HttpServer){
    const io = new Server(httpServer,{
        cors:{
            origin:'*'
        }
    });
    //middleware and can be add another midleware
    io.use(socketAuth);

    io.on('connection',(socket)=>{
        console.log("new user is connected");
        console.log(socket.id);
        socket.on('private:send',(data:{to:"doaa",text:'hi'},ack:(sucess:boolean,meg?:string)=>void)=>{
            ack(true,"send");
        })
        io.emit("new_user_connected",{userName:'doaa'})
    })
}