import { WebSocketServer } from "ws";
import app from './app.js';

const PORT = 4000;
const server = new WebSocketServer({port: PORT});


console.log(`WebSocket server is running on ws://localhost:${PORT}`);

server.on('connection', (ws) => {
    console.log('New client connected');
    app.handleConnection(ws);
});