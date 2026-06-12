import { io } from "socket.io-client";

const socket = io("http://localhost:8080");

socket.on("connect", () => {
    console.log("connected");

    socket.emit("join", "102");
});

socket.on("notification", (data) => {
    console.log("notification received");
    console.log(data);
});