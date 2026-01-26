const express = require("express");
const http = require("http");
const socketio = require("socket.io");

const app = express();
const server = http.createServer(app);
const io = socketio(server);

let users = 0;

app.use(express.static("public"));

io.on("connection", socket => {
    users++;
    io.emit("userCount", users);

    socket.on("join", username => {
        socket.username = username;
    });

    socket.on("message", msg => {
        io.emit("message", { username: socket.username, text: msg });
    });

    socket.on("disconnect", () => {
        users--;
        io.emit("userCount", users);
    });
});

server.listen(3000, () => console.log("Server running on http://localhost:3000"));
