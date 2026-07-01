const userModel = require("../models/userModel");

async function createUser(data) {
    return await userModel.create(data)
};

async function findUserByEmail(email) {
    return await userModel.findOne({ email })
};

async function findUserById(id) {
    return await userModel.findById(id)
};

module.exports = {
    createUser,
    findUserByEmail,
    findUserById
};