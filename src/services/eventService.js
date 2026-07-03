const eventRepo = require("../repositories/eventRepo");
const AppError = require("../utils/AppError");

async function createEvent(data, organizerId) {
    
    return eventRepo.createEvent({
        ...data,
        organizer: organizerId
    });
}

async function getAllEvents() {
    return await eventRepo.findAllEvents();
}

async function getEventById(id) {
    const event = await eventRepo.findEventById(id);

    if (!event) {
        throw new AppError("Event not found", 404);
    }

    return event;
}

async function updateEvent(id, data, organizerId) {
    const event = await eventRepo.findEventById(id);

    if (!event) {
        throw new AppError("Event not found", 404);
    }

    if (event.organizer._id.toString() !== organizerId.toString()) {
        throw new AppError("You are not authorized to update this event",
            403
        );
    }

    return await eventRepo.updateEvent(id, data)
}

async function deleteEvent(id, organizerId) {
    const event = await eventRepo.findEventById(id);

    if (!event) {
        throw new AppError("Event not found", 404);
    }

    if (event.organizer._id.toString() !== organizerId.toString()) {
        throw new AppError("You are not authorized to delete this event",
            403
        );
    }

    await eventRepo.deleteEvent(id);

    return;
}

module.exports = {
    createEvent,
    getAllEvents,
    getEventById,
    updateEvent,
    deleteEvent
};