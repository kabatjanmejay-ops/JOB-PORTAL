const Application = require('../models/application')
const Job = require('../models/job')
const Profile = require('../models/studentprofile')

exports.applyjob = async (req, res, next) => {
    try {
        const jobData = await Job.findById(req.params.id)
        if (!jobData || jobData.status !== "approved") {
            let err = new Error("Job not available")
            err.statuscode = 404
            return next(err)
        }

        const studentProfile = await Profile.findOne({ userid: req.user.id })
        if (!studentProfile) {
            let err = new Error("Create your profile before applying")
            err.statuscode = 400
            return next(err)
        }

        const alreadyApplied = await Application.findOne({
            studentid: studentProfile._id,
            jobid: jobData._id
        })
        if (alreadyApplied) {
            let err = new Error("You have already applied to this job")
            err.statuscode = 409
            return next(err)
        }

        const data = await Application.create({
            studentid: studentProfile._id,
            jobid: jobData._id,
            recruiterid: jobData.createdby
        })

        res.status(201).json({ success: true, message: "Applied successfully", data })
    } catch (err) {
        next(err)
    }
}

exports.getapplications = async (req, res, next) => {
    try {
        let filter = {}

        if (req.user.role === "student") {
            const studentProfile = await Profile.findOne({ userid: req.user.id })
            if (!studentProfile) {
                return res.status(200).json({ success: true, data: [] })
            }
            filter.studentid = studentProfile._id
        } else if (req.user.role === "recruiter") {
            filter.recruiterid = req.user.id
        }
        // admin sees all applications

        const data = await Application.find(filter)
            .populate("studentid")
            .populate("jobid")
            .sort({ createdAt: -1 })

        res.status(200).json({ success: true, data })
    } catch (err) {
        next(err)
    }
}

exports.updatestatus = async (req, res, next) => {
    try {
        const { status } = req.body // "shortlisted" or "rejected"
        if (!["shortlisted", "rejected"].includes(status)) {
            let err = new Error("Status must be shortlisted or rejected")
            err.statuscode = 400
            return next(err)
        }

        const appData = await Application.findById(req.params.id)
        if (!appData) {
            let err = new Error("Application not found")
            err.statuscode = 404
            return next(err)
        }

        if (appData.recruiterid !== req.user.id) {
            let err = new Error("You can only shortlist candidates for your own jobs")
            err.statuscode = 403
            return next(err)
        }

        appData.status = status
        await appData.save()

        res.status(200).json({ success: true, message: `Candidate ${status}`, data: appData })
    } catch (err) {
        next(err)
    }
}