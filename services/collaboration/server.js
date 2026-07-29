import { Server } from "socket.io";

const io = new Server(5000, {
  cors: { origin: "*" }
});

io.on("connection", (socket) => {
  console.log("Client connected");
  socket.on("update", (data) => {
    socket.broadcast.emit("update", data);
  });
});

console.log("Collaboration server running on port 5000");
