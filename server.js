const http = require("http");
const WebSocket = require("ws");

const port = process.env.PORT || 3000;

const server = http.createServer((req, res) => {
  res.writeHead(200, { "Content-Type": "text/plain" });
  res.end("Radio server running");
});

const wss = new WebSocket.Server({ server });

let clients = [];

wss.on("connection", (ws) => {
  console.log("Novo cliente conectado");

  clients.push(ws);

  ws.on("message", (message) => {
    console.log("Mensagem recebida");

    clients.forEach((client) => {
      if (client.readyState === WebSocket.OPEN) {
        client.send(message);
      }
    });
  });

  ws.on("close", () => {
    console.log("Cliente desconectado");
    clients = clients.filter((c) => c !== ws);
  });
});

server.listen(port, () => {
  console.log("Servidor rodando na porta", port);
});
