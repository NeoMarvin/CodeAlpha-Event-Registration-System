const express = require("express");
const app = express();
const authRoute = require("./routes/authRoutes");

app.use(express.json());

app.get("/", (req, res) => {
    res.send({
        message: "Event Registration system API is Ready"
    })
})

app.use("/api/auth", authRoute)

module.exports = app;