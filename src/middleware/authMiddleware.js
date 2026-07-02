const jwt = require("jsonwebtoken");
const authRepo = require("../repositories/authRepo");
const AppError = require("../utils/AppError");

async function protect(req, res, next) {
    let token;

    if (
        req.headers.authorization &&
        req.headers.authorization.startsWith("Bearer")
    ) {
        token = req.headers.authorization.split(" ")[1];
    }

    if (!token) {
        return next(new AppError("Not authorized", 401));
    }

    try {
        const decoded = jwt.verify(
            token,
            process.env.JWT_SECRET_KEY
        );

        const user = await authRepo.findUserById(decoded.id);

        if (!user) {
            return next(new AppError("User no longer exists", 401));
        }

        req.user = user;

        next();

    } catch (error) {
        next(new AppError("Invalid token", 401));
    }
}

module.exports = protect;