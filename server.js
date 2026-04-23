const express = require("express");
const http = require("http");
const { Server } = require("socket.io");

const app = express();
const server = http.createServer(app);
const io = new Server(server);

app.use(express.static("public"));

io.on("connection", (socket) => {
  console.log("유저 접속");

  socket.on("chat message", (data) => {
    io.emit("chat message", data);
  });

  socket.on("disconnect", () => {
    console.log("유저 나감");
  });
});

const PORT = process.env.PORT || 3000;

server.listen(PORT, () => {
  console.log("서버 실행중");
});