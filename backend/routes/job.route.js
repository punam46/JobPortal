import express from "express";
import { getAdminJobs, getAllJobs, getJobById, postJob } from "../controllers/job.controller.js";

import isAuthenticate from "../middleware/isAuthenticate.js";
const router = express.Router();

router.route("/post").post(isAuthenticate,postJob)
router.route("/get").get(isAuthenticate,getAllJobs)
router.route("/getadminjobs").get(isAuthenticate,getAdminJobs)
router.route("/get/:jobId").get(isAuthenticate,getJobById)


export default router