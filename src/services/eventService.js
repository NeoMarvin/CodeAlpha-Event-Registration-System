const eventRepo = require("../repositories/eventRepo");
const AppError = require("../utils/AppError");

async function createEvent(data, organizerId) {
    
    return eventRepo.createEvent({
        ...data,
        organizer: organizerId
    });
}


module.exports = {
    createEvent
};