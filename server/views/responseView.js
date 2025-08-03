function renderResponse(request) {
   // this file return a static message at least for now ---sho get ??
    return JSON.stringify({
        message: "Hello Client, request received successfully!"
    });
}

export default { renderResponse };
