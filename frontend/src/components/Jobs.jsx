import { useSelector } from "react-redux";
import FilterCard from "./FilterCard";
import Job from './Job';
import Navbar from "./shared/Navbar";
import useGetAllJobs from "../hooks/useGetAllJobs";
import { useState, useEffect } from "react";
// const jobsArray=[1,2,3,4,5,6,7,8]
const Jobs = () => {
     useGetAllJobs();
    const { allJobs } = useSelector(store => store.job);
     const [filteredJobs, setFilteredJobs] = useState([]);

      useEffect(() => {
    setFilteredJobs(allJobs);   // when jobs load
  }, [allJobs]);

  const handleFilterChange = (filters) => {
    let filtered = allJobs;

    if (filters.location) {
      filtered = filtered.filter(job => job.location === filters.location);
    }

    if (filters.industry) {
      filtered = filtered.filter(job => job.jobType === filters.industry);
    }

    if (filters.salary) {
      filtered = filtered.filter(job => job.salaryRange === filters.salary);
    }

    setFilteredJobs(filtered);
  };

    console.log("Jobs from Redux:", allJobs);
  return (
      <div>
          <Navbar/>
          <div className="max-w-7xl mx-auto mt-5">
              <div className="flex gap-5">
                  <div className="w-[20%]">
                      <FilterCard onFilterChange={handleFilterChange}/>
                  </div>
                  
                  {
  !filteredJobs || filteredJobs.length === 0 ? <span>Job not Found</span> : 
 (
                          <div className="flex-1 h-[88vh] overflow-y-auto pb-5">
                              <div className="grid grid-cols-3 gap-4">
                                  {
                                      filteredJobs.map((job) => (
                                          <div key={job?._id}><Job job={job} />
                                              </div>))
                                  }
                                  
                              </div>
                                
                          </div>
                      )
              
           }
          </div>
          </div>
         
    </div>
  )
}

export default Jobs
