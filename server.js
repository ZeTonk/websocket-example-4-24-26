const WebSocket = require("ws");

const wss = new WebSocket.Server({
  port: 8802,
});

wss.on("connection", (ws) => {
  console.log("Connection Established!");
  ws.on("close", () => {
    console.log("Client Disconected.");
  });
});
