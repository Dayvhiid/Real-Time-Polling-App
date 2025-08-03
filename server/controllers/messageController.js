import requestModel from '../models/requestModel.js';
import requestView from  '../views/responseView.js';

function processRequest(rawMessage) {
    try {
        const parsedRequest = requestModel.parse(rawMessage);
        return responseView.renderResponse(parsedRequest);
    } catch (error) {
        return JSON.stringify({ error: "Invalid request format" });
    }
}

export default { processRequest };