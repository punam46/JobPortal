// import { Button } from "@/components/ui/button";import { Button } from "@/components/ui/button";
// import { Input } from "@/components/ui/input";
// import { Label } from "@/components/ui/label";
// import { RadioGroup } from "@/components/ui/radio-group";
// import { useNavigate } from "react-router-dom";

// import axios from 'axios';
// import { USER_API_END_POINT } from "../../utils/constant";

// import { useState } from "react";
// import { Link } from "react-router-dom";

// import { toast } from "sonner";


// import Navbar from '../shared/Navbar';

// const Login = () => {
//   const [input, setInput] = useState({
    
//     email: "",
    
//     password: "",
//     role: "",
    
//   })
//   const navigate = useNavigate();
//   const changeEventHandler = (e) => {
//     setInput({...input,[e.target.name]:e.target.value})
//   }

//   const submitHandler = async (e) => {
//         e.preventDefault();
        
//         try {
//             const res = await axios.post(`${USER_API_END_POINT}/login`, input, {
//                 headers: {
//                     "Content-Type":"application/json"
//                 },
//                 withCredentials:true,
//             })
//             if (res.data.success) {
//                 navigate("/")
//                 toast.success(res.data.message)
//             }
//         } catch (error) {
//             console.log(error)
            
//         }
    
//     }
//   return (
//       <div>
//           <Navbar/>
//           <div className="flex items-center justify-center max-w-7xl mx-auto">
//               <form onSubmit={submitHandler} className="w-1/2 border border-gray-200 rounded-md p-4 my-10">
//                   <h1 className='font-bold text-xl mb-5'>Login Here!</h1>
                  
//                   <div className="my-2">
//                       <Label>Email</Label>
//                       <Input
//                        type="text"
//                            value={input.email}
//                           name="email"
//                           onChange={changeEventHandler}
//                       placeholder="Enter your email"
//                       />
//                   </div>

                  

//                   <div className="my-2">
//                       <Label>password</Label>
//                       <Input
//                       type="password"
//                         value={input.password}
//                         name="password"
//                         onChange={changeEventHandler}
//                         placeholder="Enter your password"
//                       />
//                   </div>
//                   <div className="flex items-center justify-between">
//                       <RadioGroup className='flex items-center gap-4 my-5'>
//                           <div className='flex items-center gap-4 my-5'>
//                       <div className="flex items-center space-x-2">
//                   <Input type="radio"
//                     name="role"
//                                 value="student"
//                                       checked={input.role === "student"}
//                     onChange={changeEventHandler}
//                      className="cursor-pointer"
//                               />
//                        <Label htmlFor="r1">Student</Label>
//                     </div>
                   
                      
//                       <div className="flex items-center space-x-2">
//                               <Input type="radio"
//                                 name="role"
//                                       value="recruiter"
//                                       checked={input.role === "recruiter"}
//                                       onChange={changeEventHandler}
//                                   className="cursor-pointer"
//                               />
//                        <Label htmlFor="r1">Recruiter</Label>
//                               </div>
//                               </div>
//                       </RadioGroup>
                      
                     
                      
//                   </div>
//                   <Button type="submit" className="w-full my-4">Login</Button>
//                   <span >Don't have an account?<Link to="/signup" className="text-cyan-800 font-semibold">SignUp</Link></span>

//               </form>
//           </div>
//       </div>
     
//   )
// }

// export default Login
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import axios from "axios";
import { Loader2 } from "lucide-react";
import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link, useNavigate } from "react-router-dom";
import { toast } from "sonner";
import { setLoading, setUser } from "../../redux/authSlice";
import { USER_API_END_POINT } from "../../utils/constant";
import Navbar from "../shared/Navbar";
 
const Login = () => {
  const [input, setInput] = useState({
    email: "",
    password: "",
    role: "",
  });
 
  const { loading } = useSelector(store => store.auth);
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const changeEventHandler = (e) => {
    setInput({ ...input, [e.target.name]: e.target.value });
  };
 
  const submitHandler = async (e) => {
    e.preventDefault();
 
    try {
      dispatch(setLoading(true));
      const res = await axios.post(`${USER_API_END_POINT}/login`, input, {
        headers: {
          "Content-Type": "application/json",
        },
        withCredentials: true,
      });
 
      if (res.data.success) {
        dispatch(setUser(res.data.user))
        toast.success(res.data.message);
        navigate("/");
       
      }
    } catch (error) {
      console.log(error);
      toast.error(error?.response?.data?.message || "Login failed. Try again.");
    } finally {
      dispatch(setLoading(false))
    }
  };
 
  return (
    <div>
      <Navbar />
      <div className="flex items-center justify-center max-w-7xl mx-auto">
        <form
          onSubmit={submitHandler}
          className="w-1/2 border border-gray-200 rounded-md p-4 my-10"
        >
          <h1 className="font-bold text-xl mb-5">Login Here!</h1>
 
          {/* Email */}
          <div className="my-2">
            <Label htmlFor="email">Email</Label>
            <Input
              id="email"
              type="text"
              value={input.email}
              name="email"
              onChange={changeEventHandler}
              placeholder="Enter your email"
            />
          </div>
 
          {/* Password */}
          <div className="my-2">
            <Label htmlFor="password">Password</Label>
            <Input
              id="password"
              type="password"
              value={input.password}
              name="password"
              onChange={changeEventHandler}
              placeholder="Enter your password"
            />
          </div>
 
          {/* Role Selection - Fixed Radio Buttons */}
          <div className="my-4">
            <Label className="block mb-2">Select Role</Label>
            <div className="flex items-center space-x-6">
              <div className="flex items-center space-x-2">
                <Input
                  type="radio"
                  id="student"
                  name="role"
                  value="student"
                  checked={input.role === "student"}
                  onChange={changeEventHandler}
                  className="cursor-pointer h-4 w-4" // Smaller size
                />
                <Label htmlFor="student" className="text-sm">Student</Label>
              </div>
 
              <div className="flex items-center space-x-2">
                <Input
                  type="radio"
                  id="recruiter"
                  name="role"
                  value="recruiter"
                  checked={input.role === "recruiter"}
                  onChange={changeEventHandler}
                  className="cursor-pointer h-4 w-4" // Smaller size
                />
                <Label htmlFor="recruiter" className="text-sm">Recruiter</Label>
              </div>
            </div>
          </div>
          {
            loading ? <Button className='w-full my-4'><Loader2 className="mr-2 h-4 w-4 animate-spin" />Loading...</Button> :
             
          <button
            type="submit"
            className="w-full bg-gray-700 text-white py-2 rounded-md my-4 hover:bg-gray-900 transition-colors"
          >
            Login
        </button>
          
          }
          

 
          {/* Signup Link */}
          <div className="text-center mt-4">
            <span className="text-sm">
              Don't have an account?{" "}
              <Link to="/signup" className="text-cyan-800 font-semibold hover:underline">
                Sign Up
              </Link>
            </span>
          </div>
        </form>
      </div>
    </div>
  );
};
 
export default Login;