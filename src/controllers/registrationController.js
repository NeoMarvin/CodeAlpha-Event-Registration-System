const registrationService = require("../services/registrationService");
const asyncWrapper = require("../utils/asyncWrapper");

const createRegistration = asyncWrapper(async (req, res) => {
    const result = await registrationService.createRegistration(
        req.body
    );

    res.status(201).json({
        success: true,
        message: "Registration successful",
        data: result
    });
})

const getAllRegistrations = asyncWrapper(async (req, res) => {
    const registrations = await registrationService.getAllRegistrations();

    res.status(200).json({
        success: true,
        count: registrations.length,
        data: registrations
    });
});

const getRegistrationById = asyncWrapper(async (req, res) => {
    const registration = await registrationService.getRegistrationById(
        req.params.id
    );

    res.status(200).json({
        success: true,
        data: registration
    });
});

const cancelRegistration = asyncWrapper(async (req, res) => {
    await registrationService.cancelRegistration(req.params.id);

    res.status(200).json({
        success: true,
        message: "Registration cancelled successfully"
    });
});

module.exports = {
    createRegistration,
    getAllRegistrations,
    getRegistrationById,
    cancelRegistration
};