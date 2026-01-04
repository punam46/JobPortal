// import { Button } from "@/components/ui/button";
// import axios from "axios";
// import { useEffect } from "react";
// import { useDispatch, useSelector } from 'react-redux';
// import { useParams } from "react-router-dom";
// import { setSingleJob } from '../redux/jobSlice';
// import { JOB_API_END_POINT } from "./../utils/constant";
// import user from "./JobDescription";
// import { Badge } from "./ui/badge";


// const JobDescription = () => {
//   const isApplied = true;
//   const params = useParams()
//   const jobId = params.id;
//   const {singleJob}=useSelector(store=>store.job)
//   const dispatch=useDispatch()

//   useEffect(() => {
//       const fetchSingleJob=async () => {
//         try {
//             const res = await axios.get(`${JOB_API_END_POINT}/get/${jobId}`, {
//   withCredentials: true,
// });

            
//             if (res.data.success) {
//                 dispatch(setSingleJob(res.data.jobs));
//             }
//         } catch (error) {
//             console.log(error)
//         }
//         }
//         fetchSingleJob();
//   },[jobId,dispatch,user?._id])
//   return (
//     <div className="max-w-7xl mx-auto my-10">
//       <div className="flex items-center justify-between">
//         <div>
//           <h1 className="font-bold text-xl">{singleJob?.title}</h1>
//       <div className="flex items-center gap-2 mt-4">
//             <Badge className={"text-cyan-800 font-bold"} variant="ghost">{singleJob?.position}Positions</Badge>
//                     <Badge className={"text-red-600 font-bold"} variant="ghost">{singleJob?.jobType}</Badge>
//                     <Badge className={"text-green-800 font-bold"} variant="ghost">{singleJob?.salary}LPA</Badge>
//       </div>
//       </div>
      
//       <Button disabled={isApplied} className={`rounded-lg ${isApplied ? 'bg-gray-600 cursor-not-allowed':'bg-[#155e75]'}`}>{  isApplied ?'Already Applied':'Apply Now'}</Button>
//       </div>
//       <div>
//         <h1 className="border-b-2 border-b-gray-300 font-medium py-4">Job Description</h1>
//         <div className="my-4">
//           <h1 className="font-bold my-1">Role:<span className="pl-4 font-normal text-gray-800">{singleJob?.title}</span></h1>

//           <h1 className="font-bold my-1">Location:<span className="pl-4 font-normal text-gray-800">{singleJob?.location}</span></h1>

//           <h1 className="font-bold my-1">Description:<span className="pl-4 font-normal text-gray-800">{singleJob?.description}</span></h1>

//           <h1 className="font-bold my-1">Experience:<span className="pl-4 font-normal text-gray-800">{singleJob?.experience}</span></h1>

//           <h1 className="font-bold my-1">Salary:<span className="pl-4 font-normal text-gray-800">{singleJob?.salary}LPA</span></h1>

//           <h1 className="font-bold my-1">Total Applications:<span className="pl-4 font-normal text-gray-800">4</span></h1>

//            <h1 className="font-bold my-1">Posted Date:<span className="pl-4 font-normal text-gray-800">4</span></h1>
//         </div>
//       </div>
//       </div>
//   )
// }

// export default JobDescription


import { Button } from "@/components/ui/button";
import axios from "axios";
import { useEffect, useState } from "react";
import { useDispatch, useSelector } from 'react-redux';
import { useParams } from "react-router-dom";
import { toast } from "sonner";
import { setSingleJob } from '../redux/jobSlice';
import { APPLICATIONS_API_END_POINT, JOB_API_END_POINT } from "./../utils/constant";
import { Badge } from "./ui/badge";

const JobDescription = () => {
  // const isApplied = true;
  // const params = useParams();
  
  // const jobId = params.id;
  

  const { id: jobId } = useParams(); // jobId is now a string
  console.log("Job ID from URL:", jobId); 
  const dispatch = useDispatch();
  const { singleJob } = useSelector(store => store.job);
  const { user } = useSelector(store => store.auth); //✅ get user from Redux
  const isInitiallyApplied = singleJob?.applications?.some(application => application.applicant === user?.id) || false;
  const [isApplied, setIsApplied] = useState(isInitiallyApplied);
  
  const applyJobHandler = async() => {
     try {
       const res = await axios.get(`${APPLICATIONS_API_END_POINT}/apply/${jobId}` ,{withCredentials: true})
       console.log(res.data)
       if (res.data.success) {
         setIsApplied(true)   //update the local state
         const updateSingleJob = { ...singleJob, applications: [...singleJob.applications, { applicant: user?._id }] }
         dispatch(setSingleJob(updateSingleJob));   //help us to real-time UI update
         toast.success(res.data.message)
       }
     } catch (error) {
       console.log(error)
       toast.error(error.response.data.message)
      
     }
   }
  

  useEffect(() => {
    console.log(`Fetching job with ID:${jobId}`);
    const fetchSingleJob = async () => {
      try {

        //const token = localStorage.getItem('token');
        const res = await axios.get(`${JOB_API_END_POINT}/get/${jobId}`, {
           headers: {
          "Content-Type": "application/json",
        },
          withCredentials: true
        });
         console.log(res)
        

        if (res.data.success) {
          dispatch(setSingleJob(res.data.job));
          setIsApplied(res.data.job.applications.some(application.applicant===user?._id)) //Ensure the state is in sync with fetched data
        } else {
        console.error("API Error:", res.data.message);
      }
      } catch (error) {
        console.log(error);
      }
    };

   if (jobId) {
    fetchSingleJob();
  }
  }, [jobId, dispatch, user?._id]); // ✅ valid dependency

  return (
    <div className="max-w-7xl mx-auto my-10">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-bold text-xl">{singleJob?.title}</h1>
          <div className="flex items-center gap-2 mt-4">
            <Badge className={"text-cyan-800 font-bold"} variant="ghost">
              {singleJob?.position} Positions
            </Badge>
            <Badge className={"text-red-600 font-bold"} variant="ghost">
              {singleJob?.jobType}
            </Badge>
            <Badge className={"text-green-800 font-bold"} variant="ghost">
              {singleJob?.salary} LPA
            </Badge>
          </div>
        </div>

        <Button
          onClick={isApplied? null:applyJobHandler}
          disabled={isApplied}
          className={`rounded-lg ${
            isApplied ? "bg-gray-600 cursor-not-allowed" : "bg-[#155e75]"
          }`}
        >
          {isApplied ? "Already Applied" : "Apply Now"}
        </Button>
      </div>

      <div>
        <h1 className="border-b-2 border-b-gray-300 font-medium py-4">
          Job Description
        </h1>
        <div className="my-4">
          <h1 className="font-bold my-1">
            Role:
            <span className="pl-4 font-normal text-gray-800">
              {singleJob?.title}
            </span>
          </h1>

          <h1 className="font-bold my-1">
            Location:
            <span className="pl-4 font-normal text-gray-800">
              {singleJob?.location}
            </span>
          </h1>

          <h1 className="font-bold my-1">
            Description:
            <span className="pl-4 font-normal text-gray-800">
              {singleJob?.description}
            </span>
          </h1>

          <h1 className="font-bold my-1">
            Experience:
            <span className="pl-4 font-normal text-gray-800">
              {singleJob?.experience}
            </span>
          </h1>

          <h1 className="font-bold my-1">
            Salary:
            <span className="pl-4 font-normal text-gray-800">
              {singleJob?.salary} LPA
            </span>
          </h1>

          <h1 className="font-bold my-1">
            Total Applications:
            <span className="pl-4 font-normal text-gray-800">{singleJob?.applications?.length}</span>
          </h1>

          <h1 className="font-bold my-1">
            Posted Date:
            <span className="pl-4 font-normal text-gray-800">{new Date(singleJob?.createdAt).toLocaleDateString()}</span>
          </h1>
        </div>
      </div>
    </div>
  );
};

export default JobDescription;
