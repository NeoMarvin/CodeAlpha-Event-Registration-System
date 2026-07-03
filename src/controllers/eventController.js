const eventService = require("../services/eventService");
const asyncWrapper = require("../utils/asyncWrapper");


const createEvent = asyncWrapper(async (req, res) => {
    const event = await eventService.createEvent(
        req.body,
        req.user._id
    );

    res.status(201).json({
        success: true,
        message: "Event created successfully",
        data: event
    });
})

const getAllEvents = asyncWrapper(async (req, res) => {
    const events = await eventService.getAllEvents();

    res.status(200).json({
        success: true,
        count: events.length,
        data: events
    });
});

const getEventById = asyncWrapper(async (req, res) => {
    const event = await eventService.getEventById(req.params.id);

    res.status(200).json({
        success: true,
        data: event
    });
});

const updateEvent = asyncWrapper(async (req, res) => {
    
    const result = await eventService.updateEvent(
        req.params.id,
        req.body,
        req.user._id
    );

    res.status(200).json({
        success: true,
        message: "Event Updated successfully",
        data: result
    });
})

const deleteEvent = asyncWrapper(async (req, res) => {

    await eventService.deleteEvent(
        req.params.id,
        req.user._id
    );

    res.status(200).json({
        success: true,
        message: "Event deleted successfully"
    });

});

module.exports = {
    createEvent,
    getAllEvents,
    getEventById,
    updateEvent,
    deleteEvent
};