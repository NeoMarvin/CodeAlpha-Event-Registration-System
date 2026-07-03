const registrationModel = require("../models/registrationModel");

async function createRegistration(data) {
    return await registrationModel.create(data);
}

async function findAllRegistrations() {
    return await registrationModel
        .find()
        .populate("event", "title date location");
}

async function findRegistrationById(id) {
    return await registrationModel
        .findById(id)
        .populate("event", "title date location");
}

async function deleteRegistration(id) {
    return await registrationModel.findByIdAndDelete(id);
}

async function findRegistrationByEmailAndEvent(email, eventId) {
    return await registrationModel.findOne({
        email,
        event: eventId
    });
}

async function countRegistrations(eventId) {
    return registrationModel.countDocuments({
        event: eventId,
        status: "registered"
    });
}

module.exports = {
    createRegistration,
    findAllRegistrations,
    findRegistrationById,
    deleteRegistration,
    findRegistrationByEmailAndEvent,
    countRegistrations
};