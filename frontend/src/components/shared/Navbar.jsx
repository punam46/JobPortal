import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { setUser } from "@/redux/authSlice.js"; // or wherever it is defined
import axios from "axios";
import { LogOut, User2 } from 'lucide-react';
import { useDispatch, useSelector } from "react-redux";
import { Link, useNavigate } from "react-router-dom";
import { toast } from "sonner";
import { USER_API_END_POINT } from "../../utils/constant";
import {
    Popover,
    PopoverContent,
    PopoverTrigger,
} from "../ui/popover";
const Navbar = () => {
    
    const { user } = useSelector(store => store.auth)
    const dispatch = useDispatch()
    const navigate=useNavigate()
    const logoutHandler=async () => {
        try {
            const res = await axios.get(`${USER_API_END_POINT}/logout`)
            if (res.data.success) {
                dispatch(setUser(null));
                navigate("/")
                toast.success(res.data.message)
            }
        } catch (error) {
            console.log(error)
            toast.error(error.response.data.message)
        }
    }

  return (
      <div className='bg-white'>
          <div className="flex items-center justify-between mx-auto max-w-7xl h-16">
          <div>
              <h1 className='text-2xl font-bold'>Job<span className='text-red-600'>Portal</span></h1>
          </div>
          <div className="flex items-center gap-12">
              <ul className="flex font-medium items-center gap-5">
                  <li><Link to="/" className="hover:text-cyan-600">Home</Link></li>
                  <li><Link to="/jobs" className="hover:text-cyan-600">Jobs</Link></li>
                  <li><Link to="/browse" className="hover:text-cyan-600">Browse</Link></li>
                  </ul>
                  {
                      !user ? (
                          <div className="flex items-center gap-2">
                              <Link to="/login"><Button variant="outline">Login</Button></Link>
                              
                              <Link to="/signup"><Button variant="outline" className="hover:bg-cyan-700">SignUp</Button></Link>
                          </div>
                      ) : (
                              <Popover>

                      <PopoverTrigger asChild>
                          
                 <Avatar className='cursor-pointer'>
  <AvatarImage src={user?.profile?.profilePhoto} />
  <AvatarFallback>CN</AvatarFallback>
</Avatar>
        </PopoverTrigger>
                      <PopoverContent className='w-80'>
                          <div className="flex gap-4 shadow-md space-y-2">
                          <Avatar className='cursor-pointer'>
  <AvatarImage src={user?.profile?.profilePhoto} />
  <AvatarFallback>CN</AvatarFallback>
                              </Avatar>
                             <div>
                                              <h1 className="font-semibold ">{user?.fullName}</h1>
                                              <p className="text-sm text-muted-foreground">{user?.profile?.bio}</p>
                                  </div>
                          </div>
                          
                          <div className="flex flex-col text-gray-600">
                              <div className="flex w-fit items-center gap-2 cursor-pointer">
                                  <User2 />

                                  <Button variant="link"><Link to="/profile">View Profile</Link></Button>
                              </div>
                              <div className="flex w-fit items-center gap-2 cursor-pointer">
                                  <LogOut />
                                  <Button onClick={logoutHandler} variant="link">logOut</Button>
                                  </div>
                          </div>
                      </PopoverContent>
                  </Popover>
                              
                      )
                  }
                  
                  

          </div>
          </div>
          </div>
  )
}

export default Navbar
