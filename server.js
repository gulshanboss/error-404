const express = require('express');
const http = require('http');
const { Server } = require('socket.io');
const path = require('path');

const app = express();
const server = http.createServer(app);
const io = new Server(server);

// यहाँ फिक्स यूज़रनेम और पासवर्ड सेट है
const FIXED_USERNAME = "Boss";
const FIXED_PASSWORD = "Hacker";

app.use(express.static(path.join(__dirname, 'public')));

io.on('connection', (socket) => {
    socket.on('join-room', (data) => {
        if (data && data.username === FIXED_USERNAME && data.password === FIXED_PASSWORD) {
            socket.join(FIXED_PASSWORD);
            socket.emit('auth-success');
        } else {
            socket.emit('auth-error', 'गलत यूज़रनेम या पासवर्ड! अंदर जाने की अनुमति नहीं है।');
        }
    });

    socket.on('send-message', (data) => {
        if (data.room === FIXED_PASSWORD) {
            io.to(FIXED_PASSWORD).emit('receive-message', {
                sender: data.sender,
                text: data.text
            });
        }
    });
});

const PORT = process.env.PORT || 3000;
server.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
