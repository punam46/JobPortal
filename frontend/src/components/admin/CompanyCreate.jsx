// import { Button } from "@/components/ui/button";
// import { Input } from "@/components/ui/input";
// import { Label } from "@/components/ui/label";
// import axios from "axios";
// import { useState } from "react";
// import { useDispatch } from "react-redux";
// import { useNavigate } from "react-router-dom";
// import { toast } from "sonner";
// import { setSingleCompany } from "../../redux/companySlice";
// import { COMPANY_API_END_POINT } from "../../utils/constant";
// import Navbar from "../shared/Navbar";
// const CompanyCreate = () => {
//   const navigate = useNavigate();
//   const dispatch = useDispatch();
//   const [companyName, setCompanyName] = useState("");


//   const registerNewCompany = async () => {
//      if (!companyName.trim()) {
//     toast.error("Company name is required");
//     return;
//   }
//     try {
//       const res = await axios.post(`${COMPANY_API_END_POINT}/register`, {name: companyName }, {
//         headers: {
//           'Content-Type': 'application/json'
//         },
//         withCredentials: true
//       });
//       if (res?.data?.success  && res?.data?.company) {
//         dispatch(setSingleCompany(res.data.company))
//         toast.success(res.data.message  ||"Company created succesfully")
//         const companyId = res?.data?.company?._id;
//         navigate(`admin/companies/${companyId}`)
       
//       }
//     } catch (error) {
//   console.error(error);
//   const message = error.response?.data?.message || "Something went wrong!";
//   toast.error(message);
// }

//   }
//   return (
//     <div>
//       <Navbar />
//       <div className='max-w-4xl mx-auto'>
//         <h1 className='font-bold text-2xl'>Your Company Name</h1>
//         <p className='text-gray-500'>What would you like to give your company name? you can change this later</p>

//         <Label>Company Name</Label>
//         <Input
//           type="text"
//           className="my-2"
//           placeholder="Microsoft,etc"
//           onChange={(e)=>setCompanyName(e.target.value)}
//         />
//         <div className="flex items-center gap-2 my-10">
//           <Button variant="outline" onClick={()=>navigate(`/admin/companies/`)
// }>Cancel</Button>
//           <Button onClick={registerNewCompany}>Continue</Button>
//         </div>

//       </div>
//     </div>
//   )
// }

// export default CompanyCreate




import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import axios from "axios";
import { useState } from "react";
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import { toast } from "sonner";
import { setSingleCompany } from "../../redux/companySlice";
import { COMPANY_API_END_POINT } from "../../utils/constant";
import Navbar from "../shared/Navbar";

const CompanyCreate = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const [companyName, setCompanyName] = useState("");

  // const registerNewCompany = async () => {
  //   if (!companyName.trim()) {
  //     toast.error("Company name is required");
  //     return;
  //   }
  //   try {
  //     const token = localStorage.getItem("token"); 
  //     const res = await axios.post(`${COMPANY_API_END_POINT}/register`, 
  //       { companyName }, // ✅ FIXED payload key
  //       {
  //         headers: {
  //           "Content-Type": "application/json",
  //           Authorization: `Bearer ${token}`,
  //         },
  //          withCredentials: true
         
  //       }
  //     );
  //      console.log("API Response:", res.data);

  //     if (res?.data?.success && res?.data?.company) {
  //       dispatch(setSingleCompany(res.data.company));
  //       toast.success(res.data.message || "Company created successfully");
  //       const companyId = res.data.company._id;
  //       navigate(`/admin/companies/${companyId}`); // ✅ FIXED path
  //     }
  //   } catch (error) {
  //     console.error(error);
  //     const message = error.response?.data?.message || "Something went wrong!";
  //     toast.error(message);
  //   }
  // };


  const registerNewCompany = async () => {
  try {
    console.log("➡️ Sending company register request...");

    const res = await axios.post(`${COMPANY_API_END_POINT}/register`, 
      { companyName },
      { withCredentials: true }
    );

    console.log("✅ API Response:", res.data);

    if (res?.data?.success && res?.data?.company) {
      dispatch(setSingleCompany(res.data.company));
      toast.success(res.data.message || "Company created successfully");
      const companyId = res.data.company._id;
      navigate(`/admin/companies/${companyId}`);
    }
  } catch (error) {
    console.error("❌ API Error:", error);

    // Optional: show the actual backend message
    const message = error.response?.data?.message || "Something went wrong!";
    toast.error(message);
  }
};

  return (
    <div>
      <Navbar />
      <div className="max-w-4xl mx-auto">
        <h1 className="font-bold text-2xl">Your Company Name</h1>
        <p className="text-gray-500">
          What would you like to give your company name? You can change this later.
        </p>

        <Label>Company Name</Label>
        <Input
          type="text"
          className="my-2"
          placeholder="Microsoft, etc."
          value={companyName}
          onChange={(e) => setCompanyName(e.target.value)}
        />

        <div className="flex items-center gap-2 my-10">
          <Button variant="outline" onClick={() => navigate(`/admin/companies`)}>
            Cancel
          </Button>
          <Button onClick={registerNewCompany} disabled={!companyName.trim()}>
            Continue
          </Button>
        </div>
      </div>
    </div>
  );
};

export default CompanyCreate;
