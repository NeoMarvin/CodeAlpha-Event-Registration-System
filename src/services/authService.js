const authRepo = require("../repositories/authRepo");
const AppError = require("../utils/AppError");
const bcrypt = require("bcrypt");
const generateToken = require("../utils/generateToken");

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


async function logIn(data) {
    const { email, password } = data;

    const verifiedUser = await authRepo.findUserByEmail(email);

    if (!verifiedUser) {
        throw new AppError("Invalid Credentials", 401);
    }

    const checked = await bcrypt.compare(password, verifiedUser.password);

    if (!checked) {
        throw new AppError("Invalid Credentials", 401);
    }

    const token = generateToken(verifiedUser._id);

    return {
        verifiedUser: {
            id: verifiedUser._id,
            name: verifiedUser.name,
            email: verifiedUser.email
        },
        token
    };

}

module.exports = {
    register,
    logIn
};