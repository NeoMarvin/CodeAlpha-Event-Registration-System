require("dotenv").config();
const app = require("./app");
const connectDB = require("./config/db");

const PORT = process.env.PORT;

async function startServer() {
    try {

        await connectDB();

        app.listen(PORT, () => {
            console.log(`Server is running on PORT ${PORT}`)
        })
    } catch (error) {
        console.error("Failed to Start Server:", error)
        process.exit(1)
    }
}

startServer();