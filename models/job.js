const mongoose = require('mongoose')
const schema = new mongoose.Schema({
    title: { type: String, required: true },
    description: { type: String, required: true },
    duration: { type: String, required: true },
    salary: { type: String, required: true },
    createdby: { type: String, required: true },
    status: {
        type: String,
        enum: ["pending", "approved", "rejected"],
        default: "pending"
    }
}, { timestamps: true })
module.exports = mongoose.model("Job", schema)