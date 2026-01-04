import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useNavigate } from "react-router-dom";
import Navbar from '../shared/Navbar';
import AdminJobsTable from './AdminJobsTable'
import { useEffect, useState } from "react";
import { useDispatch } from "react-redux";
import { setSearchcompanyByText } from "../../redux/companySlice";
import useGetAllAdminJobs from "../../hooks/useGetAllAdminJobs";
const AdminJobs = () => {
 useGetAllAdminJobs();
  const [input,setInput] =useState("")
  const navigate = useNavigate()
   const dispatch=useDispatch()

  useEffect(()=>{
    dispatch(setSearchJobByText(input));
  },[input])
  
  return (
    <div>
          <Navbar />
          <div className='max-w-6xl mx-auto my-10'>
              <div className="flex items-center justify-between my-5">
                  <Input className="w-fit"
              placeholder="Filter by name"
              onchange={(e)=>setInput(e.target.value)}
              
              />
              <Button onClick={()=>navigate("/admin/companies/create")} > New Jobs</Button>
              
              </div>
              
<AdminJobsTable/>
          </div>
    </div>
  )
}

export default AdminJobs
