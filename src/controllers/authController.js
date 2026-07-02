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

const login = asyncWrapper(async (req, res) => {
    const result = await authService.login(req.body);

    res.status(200).json({
        success: true,
        message: "Login successful",
        data: result
    });
});

module.exports = { 
    register,
    login
};