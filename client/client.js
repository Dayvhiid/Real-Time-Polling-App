import {WebSocket} from 'ws';

const ws = new WebSocket('ws://localhost:4000');

ws.on('open', () => {
    console.log('Connected to server');
    const request = JSON.stringify({ type: "GREETING" });
    ws.send(request);
});

ws.on('message', (message) => {
    const response = JSON.parse(message);
    console.log('Response from server:', response.message);
    ws.close(); 
});

ws.on('close', () => {
    console.log('Connection closed');
});
