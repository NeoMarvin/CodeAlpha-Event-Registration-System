const authService = require("../services/authService");
const asyncWrapper = require("../utils/asyncWrapper");

const register = asyncWrapper(async (req, res) => {
    const user = await authService.register(req.body);

    res.status(201).json({
        success: true,
        message: "User Created Successfully",
        data: user
    });
})

module.exports = { 
    register
};