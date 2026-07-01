const authRepo = require("../repositories/authRepo");
const AppError = require("../utils/AppError");
const bcrypt = require("bcrypt")

async function register(data) {
    const { name, email, password } = data;
    
    const existing = await authRepo.findUserByEmail(email);
    if (existing) {
        throw new AppError("User already exists", 409);
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const user = await authRepo.createUser({
        name,
        email,
        password: hashedPassword
    })

return {
    id: user._id,
    name: user.name,
    email: user.email
};
}

module.exports = {
    register
};