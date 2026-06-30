const mongoose = require("mongoose");

const registrationSchema = new mongoose.Schema({
    event: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Event",
        required: true
    },

    name: {
        type: String,
        required: true,
        trim: true
    },

    email: {
        type: String,
        required: true,
        trim: true,
        lowercase: true
    },

    status: {
        type: String,
        enum: ["registered", "cancelled"],
        default: "registered"
    }
},
{
    timestamps: true
}
)

module.exports = mongoose.model("Registration", registrationSchema);