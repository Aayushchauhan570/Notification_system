import { subscriber } from "../redis/redisClient.js";
import {getIO} from "../socket/socket.js";
subscriber.subscribe("notification");

subscriber.on("message", (channel, message) => {
    const data = JSON.parse(message);
    console.log("Received message from channel", channel, "data", data);
    const io = getIO();

    console.log("IO exists:", !!io);
    io.to(data.userId).emit('notification', data);

    console.log(
    `notification emitted to room ${data.userId}`
);
})