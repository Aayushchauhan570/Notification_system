import express from "express";
import { initializeSocket } from "./socket/socket.js";
import {createServer} from 'http';
import router from "./routes/notificationRoute.js";
import "./subscriber/notificationSubscriber.js";

const app = express();
app.use(express.json());

const server = createServer(app);
const io = initializeSocket(server);

app.use('/', router);

server.listen(8080, () =>{
    console.log("server is running on port http://localhost:8080");
})