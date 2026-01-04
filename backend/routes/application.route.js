import express from "express";
import { applyJob, getApplicants, getAppliedJobs, updateStatus } from "../controllers/application.controller.js";
import isAuthenticate from "../middleware/isAuthenticate.js";
const router = express.Router();


router.route("/apply/:id").get(isAuthenticate, applyJob)
router.route("/get").get(isAuthenticate,getAppliedJobs)
router.route("/:id/applicant").get(isAuthenticate,getApplicants)
router.route("/status/:id/update").put(isAuthenticate, updateStatus)

export default router


//http://localhost:5000/api/v1/user/login   for student login
//http://localhost:5000/api/v1/application/apply/68ca721280bc01f37f72c2dc   applying job succesfully

//http://localhost:5000/api/v1/application/get   get applied job