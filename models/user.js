const mongoose = require('mongoose')
const schema = new mongoose.Schema({
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    role: { type: String, enum: ["student", "recruiter", "admin"], default: "student" },
    password: { type: String, required: true },
    refresh: { type: String }
}, {
    timestamps: true 
})
module.exports = mongoose.model("user", schema)