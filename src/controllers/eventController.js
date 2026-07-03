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

module.exports = {
    createEvent
};