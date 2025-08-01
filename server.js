// server.js
const WebSocket = require("ws");
const wss = new WebSocket.Server({ port: 8080 });

wss.on("connection", (ws) => {
  ws.on("message", (data) => {
    // Broadcast message to all connected clients
    wss.clients.forEach((client) => {
      if (client.readyState === WebSocket.OPEN) {
        client.send(data); // just forward raw
      }
    });
  });

  ws.send(JSON.stringify({ username: "System", message: "Welcome!", time: new Date().toLocaleTimeString() }));
});

console.log("WebSocket server running on ws://localhost:8080");
