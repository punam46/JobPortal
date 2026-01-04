import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useNavigate } from "react-router-dom";
import useGetAllCompanies from "../../hooks/useGetAllCompanies";
import Navbar from '../shared/Navbar';
import CompaniesTable from "./CompaniesTable";
import { useEffect, useState } from "react";
import { useDispatch } from "react-redux";
import { setSearchcompanyByText } from "../../redux/companySlice";
const Companies = () => {
  useGetAllCompanies();
  const [input,setInput] =useState("")
  const navigate = useNavigate()
   const dispatch=useDispatch()

  useEffect(()=>{
    dispatch(setSearchcompanyByText(input));
  },[input])
  
  return (
    <div>
          <Navbar />
          <div className='max-w-6xl mx-auto my-10'>
              <div className="flex items-center justify-between my-5">
                  <Input className="w-fit"
              placeholder="Filter by name"
              onChange={(e)=>setInput(e.target.value)}
              
              />
              <Button onClick={()=>navigate("/admin/companies/create")} >New Company </Button>
              
              </div>
              
<CompaniesTable/>
          </div>
    </div>
  )
}

export default Companies
