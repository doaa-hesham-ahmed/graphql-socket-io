import "reflect-metadata";
import {createApp} from "./app";
import http from "node:http";
import mongoose, {Error} from "mongoose";
import {connectDB} from "./lib/db/connectDB";
import {Server} from "socket.io";
import cors from "cors";
import {initSocket} from "./lib/socket_oi/sockect";

const app = createApp();


const server = http.createServer(app);
initSocket(server);
connectDB();
server.listen(3000, ()=>{
    console.log(`server is running on PORT ${3000}`)
});

async function shutdown(){
    await mongoose.disconnect();
     server.close();
     process.exit(0);
};
process.on("SIGINT",shutdown);
process.on("SIGALRM",shutdown)