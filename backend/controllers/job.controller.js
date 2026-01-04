import mongoose from "mongoose";
import { Job } from "../models/job.model.js";

export const postJob = async (req, res) => {
    try {
        const {
            title,
            description,
            requirements,
            jobType,
            salary,
            location,
            experience,
            position,
            companyId
        } = req.body;

        const userId = req.id;

        if (
            !title || !description || !requirements || !salary ||
            !location || !experience || !position || !companyId
        ) {
            return res.status(400).json({
                message: "Something is missing",
                success: false
            });
        }

        const job = await Job.create({
            title,
            description,
            //  requirements: requirements.split(",").map(r => r.trim()),
             requirements: typeof requirements === 'string' 
    ? requirements.split(",").map(r => r.trim())
    : Array.isArray(requirements) 
      ? requirements.map(r => r.trim())
      : [],
            salary: Number(salary),
            location,
            experience,
            position,
            jobType,
            companyId,
            created_by: userId
        });

        return res.status(201).json({
            message: "New job created successfully",
            job,
            success: true
        });

    } catch (error) {
        console.log(error);
        return res.status(500).json({
            message: "Server Error",
            success: false
        });
    }
};

export const getAllJobs = async(req,res) => {
    try {
        const keyword = req.query.keyword || "";
        const query = keyword ?{
            $or: [
                { title: { $regex: keyword, $options: "i"}},
                {description:{$regex:keyword, $options:"i"}},
            ]
        }:{};
        const sortField = "company";  
       const sortOrder = 1;      

const jobs = await Job.find(query).sort({
  [sortField]: sortOrder,
  createdAt: -1
});

if (!jobs) {
    return res.status(404).json({
        message: "Jobs not found",
        success:false
    })
}
return res.status(200).json({
    jobs,
    success:true
  })

    } catch (error) {
        console.log(error)
          return res.status(500).json({
            message: "Server Error",
            success: false
        });
    }
    
}


///jobs for students
export const getJobById = async (req, res) => {
    try {
        const jobId = req.params.jobId;
        console.log("jobId:", jobId);
        if (!mongoose.Types.ObjectId.isValid(jobId)) {
      return res.status(400).json({ success: false, message: "Invalid job ID" });
    }

        const job = await Job.findById(jobId).populate({
            path:"applications"
        });
        if (!job) {
    return res.status(404).json({
        message: "Jobs not found",
        success:false
    })
        };
        return res.status(200).json({job,success:true})
    } catch (error) {
        console.log(error)
          return res.status(500).json({
            message: "Server Error",
            success: false
        });
    }
    
}

//admin ne kiti job create kela ataparynat tyasathi
export const getAdminJobs=async (req,res) => {
    try {
        const adminId = req.id;
        const jobs = await Job.find({ created_by: adminId }).populate({
            path:'company',
            createdAt:-1
        })
         if (!jobs) {
    return res.status(404).json({
        message: "Jobs not found",
        success:false
    })
        };
         return res.status(200).json({jobs,success:true})
    } catch (error) {
        console.log(error)
          return res.status(500).json({
            message: "Server Error",
            success: false
        });
    }
}