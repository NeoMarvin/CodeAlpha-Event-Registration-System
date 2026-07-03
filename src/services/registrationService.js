const registrationRepo = require("../repositories/registrationRepo");
const AppError = require("../utils/AppError");
const eventRepo = require("../repositories/eventRepo");

async function createRegistration(data) {
    const event = await eventRepo.findEventById(data.event);

    if (!event) {
        throw new AppError("Event not found", 404);
    }

    const existing = await registrationRepo.findRegistrationByEmailAndEvent(
        data.email,
        data.event
    );

    if (existing) {
        throw new AppError(
            "You have already registered for this event",
            409
        );
    }

    const registered = await registrationRepo.countRegistrations(data.event);

    if (registered >= event.capacity) {
        throw new AppError("Event is full", 400);
    }

    return await registrationRepo.createRegistration(data)
}

async function getAllRegistrations() {
    return registrationRepo.findAllRegistrations();
}

async function getRegistrationById(id) {
    const registration = await registrationRepo.findRegistrationById(id);

    if (!registration) {
        throw new AppError("Registration not found", 404);
    }

    return registration;
}

async function cancelRegistration(id) {
    const registration = await registrationRepo.findRegistrationById(id);

    if (!registration) {
        throw new AppError("Registration not found", 404);
    }

    await registrationRepo.deleteRegistration(id);

    return;
}

module.exports = {
    createRegistration,
    getAllRegistrations,
    getRegistrationById,
    cancelRegistration
}