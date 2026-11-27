const job = require('../models/job')

exports.postjob = async (req, res, next) => {
    try {
        const { title, description, duration, salary, durationunit, salaryunit } = req.body
        const data = await job.create({
            title,
            description,
            duration: `${duration} ${durationunit}`,
            salary: `${salary} ${salaryunit}`,
            createdby: req.user.id
        })
        res.status(201).json({
            success: true,
            message: "Job created successfully (pending admin approval)",
            data
        })
    } catch (err) {
        next(err)
    }
}

exports.getjobs = async (req, res, next) => {
    try {
        let filter = {}
        if (req.user.role === "student") {
            filter.status = "approved" // students only see approved jobs
        } else if (req.user.role === "recruiter") {
            filter.createdby = req.user.id // recruiters see their own jobs
        }
        // admin gets all jobs

        const data = await job.find(filter).sort({ createdAt: -1 })
        res.status(200).json({ success: true, data })
    } catch (err) {
        next(err)
    }
}

exports.moderatejob = async (req, res, next) => {
    try {
        const { status } = req.body
        if (!["approved", "rejected"].includes(status)) {
            let err = new Error("Status must be approved or rejected")
            err.statuscode = 400
            return next(err)
        }
        const data = await job.findByIdAndUpdate(
            req.params.id,
            { status },
            { new: true }
        )
        if (!data) {
            let err = new Error("Job not found")
            err.statuscode = 404
            return next(err)
        }
        res.status(200).json({ success: true, message: `Job ${status}`, data })
    } catch (err) {
        next(err)
    }
}