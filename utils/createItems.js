require('dotenv').config();

function generateRandomString(length) {
    const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
    return Array.from({length}, () => chars[Math.floor(Math.random() * chars.length)]).join('');
}

function getItems() {
    const count = process.env.COUNT_ITEMS || 1000000
    const objects = new Array();
    const startTime = Date.now();
    
    for (let i = 0; i < count; i++) {
        objects[i] = {
            id: i + 1,
            name: generateRandomString(10),
            note: generateRandomString(15)
        };
    }
    
    return objects;
}

module.exports = {
    getItems
}