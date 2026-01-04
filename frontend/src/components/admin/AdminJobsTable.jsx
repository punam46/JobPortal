import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Avatar, AvatarImage } from "@radix-ui/react-avatar";
import { Popover, PopoverContent, PopoverTrigger } from "@radix-ui/react-popover";
import { Edit2, MoreHorizontal } from "lucide-react";
import { useEffect,useState } from "react";
import { useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
const AdminJobsTable = () => {
  const { companies,searchcompanyByText} = useSelector((store) => store.company);
  const{allAdminJobs,searchJobByText}=useSelector((store)=>store.job)
   const[filterJobs,setFilterJobs]=useState(companies);
const navigate=useNavigate()

   useEffect(()=>{
    const filteredJobs=allAdminJobs.length>= 0 && allAdminJobs.filter((job)=>{
      if(!searchJobByText){
        return true;
      }
      return job?.title?.toLowerCase().includes(searchJobByText.toLowerCase())  ||job?.company?.name.toLowerCase().includes(searchJobByText.toLowerCase());
    });

    setFilterJobs(filteredJobs)
   },[allAdminJobs,searchJobByText])
  return( 
    <div>
      <Table>
        <TableCaption>A list of your recent posted jobs companies</TableCaption>
        <TableHeader>
          <TableRow>
            <TableHead>Company Name</TableHead>
            <TableHead>Role</TableHead>
            <TableHead>Date</TableHead>
            <TableHead className="text-right">Action</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {Array.isArray(companies) && companies.length === 0 ? (
            <TableRow>
              <TableCell colSpan={4} className="text-center">
                Companies Not Found
              </TableCell>
            </TableRow>
          ) : (
            filterJobs?.map((job) => (
              <TableRow key={job._id}>
                <TableCell>
                  <Avatar>
                    <AvatarImage
                      src="https://static.vecteezy.com/system/resources/previews/047/656/219/non_2x/abstract-logo-design-for-any-corporate-brand-business-company-vector.jpg"
                      className="w-10 h-10 object-cover rounded-full"
                    />
                  </Avatar>
                </TableCell>
                <TableCell>{job?.company?.name}</TableCell>
                <TableCell>{job?.title}</TableCell>
                <TableCell>{job.createdAt.split("T")[0]}</TableCell>
                <TableCell className="text-right cursor-pointer">
                  <Popover>
                    <PopoverTrigger>
                      <MoreHorizontal />
                    </PopoverTrigger>
                    <PopoverContent className="w-32">
                      <div onClick={()=>navigate(`/admin/companies/${job._id}`)} className="flex items-center gap-2 w-fit cursor-pointer">
                        <Edit2 className="w-4" />
                        <span>Edit</span>
                      </div>
                      <div onClick={()=>navigate('/admin/jobs/${job_.id')} className="flex items-center w-fit gap-2 cursor-pointer mt-2">
                        <Eye/>
                        <span>Applicants</span>
                      </div>
                    </PopoverContent>
                  </Popover>
                </TableCell>
              </TableRow>
            ))
          )}
        </TableBody>
      </Table>
    </div>
  );
};

export default AdminJobsTable;
