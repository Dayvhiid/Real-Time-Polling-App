//this file basically just define the data type 
function parse(message) {
    const data = JSON.parse(message);
    if (!data.type) {
        throw new Error("Missing 'type' field");
    }
    return data;
}

export default { parse };