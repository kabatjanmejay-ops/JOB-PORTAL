const joi = require('joi')

exports.userschema = joi.object({
    name: joi.string().min(3).max(50).required(),
    email: joi.string().email().required(),
    role: joi.string().valid("student", "recruiter").default("student"), // add "admin" back only for local testing if not using a seed script
    password: joi.string().min(6).required()
})

exports.jobschema = joi.object({
    title: joi.string().min(5).required(),
    description: joi.string().required(),
    duration: joi.number().positive().required(),
    salary: joi.number().min(0).required(),
    durationunit: joi.string().required(),
    salaryunit: joi.string().required()
})

exports.profileschema = joi.object({
    name: joi.string().min(3).max(50).required(),
    email: joi.string().email().required(),
    Cgpa: joi.number().min(7).max(10).required(), // matches models/profile.js
    degree: joi.string().valid('B.Tech', 'BCA', 'M.Tech', 'MCA').required(),
    skills: joi.string().required(),
    preferredfield: joi.string().required()
})