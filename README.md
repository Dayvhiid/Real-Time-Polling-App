# Real-Time Polling Application

A simple real-time WebSocket-based polling application built with Node.js that enables bidirectional communication between a server and clients.

## 📋 Table of Contents

- [Overview](#overview)
- [Features](#features)
- [Project Structure](#project-structure)
- [Prerequisites](#prerequisites)
- [Installation](#installation)
- [Usage](#usage)
- [API Reference](#api-reference)
- [Architecture](#architecture)
- [Contributing](#contributing)
- [License](#license)

## 🎯 Overview

This application demonstrates a real-time communication system using WebSockets. It consists of a WebSocket server that can handle multiple client connections and process various types of requests, returning appropriate responses.

## ✨ Features

- **Real-time Communication**: Instant bidirectional communication using WebSockets
- **Modular Architecture**: Clean separation of concerns with MVC pattern
- **Request Processing**: Structured request parsing and validation
- **Error Handling**: Robust error handling for invalid requests
- **ES Modules**: Modern JavaScript with ES6+ module syntax
- **Development Ready**: Hot-reload support with nodemon

## 📁 Project Structure

```
realTimePollingApp/
├── client/
│   └── client.js              # WebSocket client implementation
├── server/
│   ├── index.js               # Main server entry point
│   ├── app.js                 # WebSocket connection handler
│   ├── controllers/
│   │   └── messageController.js   # Request processing logic
│   ├── models/
│   │   └── requestModel.js    # Request data validation
│   └── views/
│       └── responseView.js    # Response formatting
├── package.json               # Project dependencies and scripts
└── README.md                  # Project documentation
```

## 📋 Prerequisites

- **Node.js** (v14.0.0 or higher)
- **npm** (comes with Node.js)

## 🚀 Installation

1. **Clone the repository** (or navigate to the project directory):
   ```bash
   cd realTimePollingApp
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Install nodemon globally** (optional, for development):
   ```bash
   npm install -g nodemon
   ```

## 🎮 Usage

### Starting the Server

**Development mode** (with auto-restart):
```bash
npm run dev
```

**Production mode**:
```bash
npm start
```

The server will start on `ws://localhost:4000` and display:
```
WebSocket server is running on ws://localhost:4000
```

### Running the Client

In a separate terminal, navigate to the client directory and run:
```bash
cd client
node client.js
```

### Expected Output

**Server Terminal**:
```
WebSocket server is running on ws://localhost:4000
New client connected
📩 Message received from client: {"type":"GREETING"}
❌ Client disconnected
```

**Client Terminal**:
```
Connected to server
Response from server: Hello Client, request received successfully!
Connection closed
```

## 📡 API Reference

### WebSocket Messages

#### Client to Server
All messages should be valid JSON with a `type` field:

```json
{
  "type": "GREETING"
}
```

#### Server to Client
The server responds with JSON messages:

**Success Response**:
```json
{
  "message": "Hello Client, request received successfully!"
}
```

**Error Response**:
```json
{
  "error": "Invalid request format"
}
```

### Message Types

| Type | Description | Example |
|------|-------------|---------|
| `GREETING` | Basic greeting message | `{"type": "GREETING"}` |

*Note: Currently, the server returns the same response regardless of message type. This can be extended for different message handling.*

## 🏗️ Architecture

### Server Components

1. **index.js**: WebSocket server initialization and connection handling
2. **app.js**: Connection event management (message, close events)
3. **messageController.js**: Business logic for processing requests
4. **requestModel.js**: Request validation and parsing
5. **responseView.js**: Response formatting and rendering

### Client Components

1. **client.js**: WebSocket client with connection management and message handling

### Data Flow

```
Client → WebSocket → app.js → messageController → requestModel + responseView → Response
```

## 🛠️ Development

### Adding New Message Types

1. **Extend the requestModel** (`server/models/requestModel.js`):
   ```javascript
   function parse(message) {
       const data = JSON.parse(message);
       if (!data.type) {
           throw new Error("Missing 'type' field");
       }
       // Add validation for new types
       return data;
   }
   ```

2. **Update the messageController** (`server/controllers/messageController.js`):
   ```javascript
   function processRequest(parsedRequest) {
       switch(parsedRequest.type) {
           case 'GREETING':
               return responseView.renderGreeting(parsedRequest);
           case 'NEW_TYPE':
               return responseView.renderNewType(parsedRequest);
           default:
               return responseView.renderDefault(parsedRequest);
       }
   }
   ```

3. **Add response handling** (`server/views/responseView.js`):
   ```javascript
   function renderNewType(request) {
       return JSON.stringify({
           message: "New type response",
           data: request
       });
   }
   ```

### Scripts

| Command | Description |
|---------|-------------|
| `npm start` | Start the server in production mode |
| `npm run dev` | Start the server in development mode with auto-restart |
| `npm test` | Run tests (not implemented) |

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/new-feature`)
3. Commit your changes (`git commit -am 'Add new feature'`)
4. Push to the branch (`git push origin feature/new-feature`)
5. Create a Pull Request

## 📄 License

This project is licensed under the ISC License - see the [LICENSE](LICENSE) file for details.

## 🔧 Troubleshooting

### Common Issues

1. **Port Already in Use**:
   ```
   Error: listen EADDRINUSE: address already in use :::4000
   ```
   - Kill the process using port 4000 or change the port in `server/index.js`

2. **Module Not Found**:
   ```
   Error: Cannot find module
   ```
   - Run `npm install` to install dependencies
   - Check that all file paths use `.js` extensions for ES modules

3. **Connection Refused**:
   ```
   Error: connect ECONNREFUSED
   ```
   - Ensure the server is running before starting the client
   - Verify the port number matches between client and server


