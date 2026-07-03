const express = require("express");
const app = express();
const authRoute = require("./routes/authRoutes");
const globalErrorHandler = require("./middleware/globalErrorHandler");
const eventRoute = require("./routes/eventRoutes");
const registrationRoute = require("./routes/registrationRoutes");

app.use(express.json());

app.get("/", (req, res) => {
    res.send({
        message: "Event Registration system API is Ready"
    })
})

app.use("/api/auth", authRoute)
app.use("/api/events", eventRoute)
app.use("/api/registrations", registrationRoute)
app.use(globalErrorHandler);

module.exports = app;