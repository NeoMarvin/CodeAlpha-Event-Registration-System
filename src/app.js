const express = require("express");
const app = express();
const authRoute = require("./routes/authRoutes");
const globalErrorHandler = require("./middleware/globalErrorHandler")

app.use(express.json());

app.get("/", (req, res) => {
    res.send({
        message: "Event Registration system API is Ready"
    })
})

app.use("/api/auth", authRoute)
app.use(globalErrorHandler);

module.exports = app;