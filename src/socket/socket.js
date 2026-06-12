import { Server} from 'socket.io';

let io;

export function initializeSocket(server) {
    io =  new Server(server, {
        cors: {
            origin: "*",
            methods: ["GET", "POST", "PATCH", "DELETE"]
        }
    });

    io.on('connection', (socket) => {
        console.log('a user connected', socket.id);


        socket.on('join', (userId) => {
            socket.join(userId);
            console.log(`user with id ${userId} joined room ${userId}`);
        })

        
        socket.on('disconnect', () => {
            console.log('user disconnected', socket.id);
        })
    })
}

export function getIO() {
    return io;
}