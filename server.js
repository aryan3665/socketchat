// const express = require("express");
// const http = require("http");
// const { Server } = require("socket.io");
// const app = express();
// const server = http.createServer(app);
// const io = new Server(server);
// app.use(express.static("public"));

// server.listen(3000, () => {
//   console.log("Server Running");
// });

// // io.on("connection", (socket) => {
// //   console.log("New User Connected");

// //    socket.on("hello", (name) => {
// //      console.log(name);
// //    });

// //     socket.emit("welcome", "Welcome Rahul");
// // });

// io.on("connection", (socket) => {
//   socket.on("message", (msg) => {
//     console.log(msg);

//      socket.emit("reply", "Server ne message receive kar liya.");
//   });
// });

const express = require("express");
const http = require("http");
const { Server } = require("socket.io");

const app = express();

// Express app ko HTTP server ke andar wrap kiya
const server = http.createServer(app);

// Socket.IO ko HTTP server ke upar attach kiya
const io = new Server(server);

// public folder serve karega
app.use(express.static("public"));

io.on("connection", (socket) => {
  console.log("New User Connected :", socket.id);

  // Client se message receive karo
  socket.on("message", (msg) => {
    console.log(msg);

    // Sender ke alawa sabko bhejo
    socket.broadcast.emit("message", msg);
  });

  socket.on("disconnect", () => {
    console.log("User Disconnected");
  });
});

server.listen(3000, () => {
  console.log("Server Running http://localhost:3000");
});