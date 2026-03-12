const WebSocket = require("ws");

const port = process.env.PORT || 3000;

const wss = new WebSocket.Server({ port });

let clients = [];

wss.on("connection", function connection(ws) {
    clients.push(ws);

    ws.on("message", function incoming(message) {
        clients.forEach(function each(client) {
            if (client !== ws && client.readyState === WebSocket.OPEN) {
                client.send(message);
            }
        });
    });

    ws.on("close", () => {
        clients = clients.filter(c => c !== ws);
    });
});

console.log("Servidor de rádio rodando na porta", port);
