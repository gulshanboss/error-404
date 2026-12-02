const express = require('express');
const http = require('http');
const { Server } = require('socket.io');
const path = require('path');

const app = express();
const server = http.createServer(app);
const io = new Server(server);

app.use(express.static(path.join(__dirname, 'public')));

io.on('connection', (socket) => {
    console.log('एक नया यूज़र जुड़ा:', socket.id);

    socket.on('join-room', (roomCode) => {
        socket.join(roomCode);
        console.log(`यूज़र ${socket.id} रूम ${roomCode} में शामिल हुआ`);
    });

    socket.on('send-message', (data) => {
        io.to(data.room).emit('receive-message', {
            sender: data.sender,
            text: data.text
        });
    });

    socket.on('disconnect', () => {
        console.log('यूज़र चला गया:', socket.id);
    });
});

const PORT = process.env.PORT || 3000;
server.listen(PORT, () => {
    console.log(`ERROR 404 सर्वर चल रहा है: http://localhost:${PORT}`);
});