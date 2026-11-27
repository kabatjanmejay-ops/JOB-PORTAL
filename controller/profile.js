const Profile = require('../models/studentprofile')

exports.saveprofile = async (req, res, next) => {
    try {
        const { name, email, Cgpa, degree, skills, preferredfield } = req.body
        const data = await Profile.findOneAndUpdate(
            { userid: req.user.id },
            { userid: req.user.id, name, email, Cgpa, degree, skills, preferredfield },
            { new: true, upsert: true, runValidators: true }
        )
        res.status(200).json({ success: true, message: "Profile saved", data })
    } catch (err) {
        next(err)
    }
}

exports.getprofile = async (req, res, next) => {
    try {
        const data = await Profile.findOne({ userid: req.user.id })
        if (!data) {
            let err = new Error("Profile not found")
            err.statuscode = 404
            return next(err)
        }
        res.status(200).json({ success: true, data })
    } catch (err) {
        next(err)
    }
}