const mongoose = require('mongoose')
const schema = new mongoose.Schema({ // fixed capital S
    userid: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "user",
        required: true,
        unique: true
    },
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    Cgpa: { type: Number, required: true, min: 7, max: 10 },
    degree: { type: String, required: true },
    skills: { type: String, required: true },
    preferredfield: { type: String, required: true }
}, {
    timestamps: true
})
module.exports = mongoose.model("Profile", schema)