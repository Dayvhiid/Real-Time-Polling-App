import messageController from './controllers/messageController.js';

function handleConnection(ws) {
    ws.on('message', (message) => {
        console.log('📩 Message received from client:', message.toString());
        const response = messageController.processRequest(message);
        ws.send(response);
    });

    ws.on('close', () => {
        console.log('❌ Client disconnected');
    });
}

export default { handleConnection };
