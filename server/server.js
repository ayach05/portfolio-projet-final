require("dotenv").config();

const express = require("express");
const http = require("http");
const { Server } = require("socket.io");
const cors = require("cors");

const { ExpressPeerServer } = require("peer");

const connectDB = require("./config/db");

const projectRoutes = require("./routes/projectRoutes");
const authRoutes = require("./routes/authRoutes");

const app = express();

connectDB();

app.use(cors());
app.use(express.json());

const server = http.createServer(app);

const io = new Server(server, {
  cors: {
    origin: "*",
  },
});

const peerServer = ExpressPeerServer(server, {
  debug: true,
});

app.use("/peerjs", peerServer);

let users = 0;

io.on("connection", (socket) => {
  console.log("Utilisateur connecté");

  users++;

  io.emit("users_count", users);

  socket.on("send_message", (data) => {
    io.emit("receive_message", data);
  });

  socket.on("typing", (name) => {
    socket.broadcast.emit("user_typing", name);
  });

  socket.on("disconnect", () => {
    console.log("Utilisateur déconnecté");

    users--;

    io.emit("users_count", users);
  });
});

app.get("/", (req, res) => {
  res.send("Serveur Socket.IO + WebRTC actif");
});

app.use("/api/projects", projectRoutes);

app.use("/api/auth", authRoutes);

const PORT = process.env.PORT || 4000;

server.listen(PORT, () => {
  console.log(`Serveur démarré sur le port ${PORT}`);
});