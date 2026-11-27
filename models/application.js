const mongoose = require('mongoose')
const schema = new mongoose.Schema({
    studentid: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Profile",
        required: true
    },
    jobid: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Job",
        required: true
    },
    recruiterid: {
        type: String,
        required: true
    },
    status: {
        type: String,
        enum: ["applied", "shortlisted", "rejected"],
        default: "applied"
    }
}, {
    timestamps: true
})
schema.index({ studentid: 1, jobid: 1 }, { unique: true })
module.exports = mongoose.model("Application", schema)