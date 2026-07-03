const eventModel = require("../models/eventModel");

async function createEvent(data) {
    return await eventModel.create(data);
}

async function findAllEvents() {
    return await eventModel
    .find()
    .populate("organizer", "name email")
    .sort({ date: 1})
}

async function findEventById(id) {
    return await eventModel
    .findById(id)
    .populate("organizer", "name email");
}

async function updateEvent(id, data) {
    return await eventModel.findByIdAndUpdate(id,
        data,
        {
            new: true,
            runValidators: true
        }
    );
}

async function deleteEvent(id) {
    return await eventModel.findByIdAndDelete(id)
}

module.exports = {
    createEvent,
    findAllEvents,
    findEventById,
    updateEvent,
    deleteEvent
};