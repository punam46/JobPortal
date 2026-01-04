// import { Button } from "@/components/ui/button";
// import {
//     Dialog,
//     DialogContent,
//     DialogHeader,
//     DialogTitle
// } from "@/components/ui/dialog";
// import { Input } from "@/components/ui/input";
// import { Label } from "@/components/ui/label";
// import { useState } from "react";
// import { useSelector } from "react-redux";


// const UpdateProfileDialogue = ({ open, setOpen }) => {
//     const [loading, setLoading] = useState(false);
//     const { user } = useSelector(store => store.auth)
    
//     const [input, setInput] = useState({
//         fullName: user?.fullname,
//         email: user?.email,
//         phoneNumber: user?.phoneNumber,
//         bio: user?.profile?.bio,
//         skills: user?.profile?.skills?.map(skill => skill),
//         file: user?.profile?.resume
//     });

//     const changeEventHandler = (e) => {
//         setInput({...input,[e.target.name]:e.target.value})
//     }
//   return (
//     <div>
//           <Dialog open={open}>
//               <DialogContent className="sm:max-w=[425px]" onInteractOutside={()=>setOpen(false)}>
//                   <DialogHeader>
//                       <DialogTitle>Update Profile</DialogTitle>
//                   </DialogHeader>
//                   <form>
//                       <div className="grid gap-4 py-4">
//                           <div className="grid grid-cols-4 items-center gap-4">
                              
//                           </div>
//                           <Label htmlFor="name">Name</Label>
//                           <Input
//                               id="name"
//                               name="name"
//                               value={input.fullname}
//                               onChange={changeEventHandler}
//                               className="col-span-3"
//                           />
//                       </div>

//                       <div className="grid gap-4 py-4">
//                           <div className="grid grid-cols-4 items-center gap-4">
                              
//                           </div>
//                           <Label htmlFor="email">Email</Label>
//                           <Input
//                               id="email"
//                               name="email"
//                               value={input.email}
//                               onChange={changeEventHandler}
//                               className="col-span-3"
//                           />
//                       </div>

//                       <div className="grid gap-4 py-4">
//                           <div className="grid grid-cols-4 items-center gap-4">
                              
//                           </div>
//                           <Label htmlFor="number">Number</Label>
//                           <Input
//                               id="number"
//                               name="number"
//                               value={input.phoneNumber}
//                               onChange={changeEventHandler}
//                               className="col-span-3"
//                           />
//                       </div>

//                       <div className="grid gap-4 py-4">
//                           <div className="grid grid-cols-4 items-center gap-4">
                              
//                           </div>
//                           <Label htmlFor="bio">Bio</Label>
//                           <Input
//                               id="bio"
//                               name="bio"
//                               value={input.bio}
//                               onChange={changeEventHandler}
//                               className="col-span-3"
//                           />
//                       </div>

//                       <div className="grid gap-4 py-4">
//                           <div className="grid grid-cols-4 items-center gap-4">
                              
//                           </div>
//                           <Label htmlFor="skills">Skills</Label>
//                           <Input
//                               id="skills"
//                               name="skills"
//                               value={input.skills}
//                               onChange={changeEventHandler}
//                               className="col-span-3"
//                           />
//                       </div>

//                       <div className="grid gap-4 py-4">
//                           <div className="grid grid-cols-4 items-center gap-4">
                              
//                           </div>
//                           <Label htmlFor="file">Resume</Label>
//                           <Input
//                               id="file"
//                               name="file"
//                               type="file"
                              
//                               accept="application/pdf"
//                               className="col-span-3"
//                           />
//                       </div>
//                       <div>
//                           <Button>Upload</Button>
//                       </div>
//                   </form>
//               </DialogContent>
              
//     </Dialog>
//     </div>
//   )
// }

// export default UpdateProfileDialogue


import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import axios from "axios";
import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { toast } from "sonner";
import { setUser } from "../redux/authSlice";
import { USER_API_END_POINT } from "./../utils/constant";

const UpdateProfileDialog = ({ open, setOpen }) => {
  const [loading, setLoading] = useState(false);
  const { user } = useSelector((store) => store.auth);

  const [input, setInput] = useState({
    fullName: user?.fullname || "",
    email: user?.email || "",
    phoneNumber: user?.phoneNumber || "",
    bio: user?.profile?.bio || "",
    skills: user?.profile?.skills?.join(", ") || "", // convert array to comma-separated string
    file: null,
  });
    
    const dispatch = useDispatch();

  const changeEventHandler = (e) => {
    const { name, value, files } = e.target;
    if (name === "file") {
      setInput({ ...input, file: files[0] });
    } else {
      setInput({ ...input, [name]: value });
    }
  };

  const handleSubmit = async (e) => {
      e.preventDefault();
      const formData = new FormData()
      formData.append("fullname",input.fullname)
      formData.append("email",input.email)
      formData.append("phoneNumber",input.phoneNumber)
      formData.append("bio",input.bio)
      formData.append("skills", input.skills)
      
      if (input.file) {
          formData.append("file", input.file);
      }
      

      try {
          const res = await axios.put(`${USER_API_END_POINT}/profile/update`, formData, {
              headers: {
                'Content-Type':'multipart/form-data'
              },
              withCredentials:true
          })
          if (res.data.success) {
              dispatch(setUser(res.data.user))
              toast.success(res.data.message)
          }
      } catch (error) {
          console.log(error)
          toast.error(error?.response?.data?.message || error.message || "Something went wrong");

      }
      setOpen(false);
    console.log(input);
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogContent className="sm:max-w-[500px]" onInteractOutside={() => setOpen(false)}>
        <DialogHeader>
          <DialogTitle>Update Profile</DialogTitle>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Full Name */}
          <div>
            <Label htmlFor="fullName">fullName</Label>
            <Input
              id="fullName"
              name="fullName"
              value={input.fullName}
              onChange={changeEventHandler}
            />
          </div>

          {/* Email */}
          <div>
            <Label htmlFor="email">Email</Label>
            <Input
              id="email"
              name="email"
              value={input.email}
              onChange={changeEventHandler}
            />
          </div>

          {/* Phone Number */}
          <div>
            <Label htmlFor="phoneNumber">Phone Number</Label>
            <Input
              id="phoneNumber"
              name="phoneNumber"
              value={input.phoneNumber}
              onChange={changeEventHandler}
            />
          </div>

          {/* Bio */}
          <div>
            <Label htmlFor="bio">Bio</Label>
            <Input
              id="bio"
              name="bio"
              value={input.bio}
              onChange={changeEventHandler}
            />
          </div>

          {/* Skills */}
          <div>
            <Label htmlFor="skills">Skills (comma-separated)</Label>
            <Input
              id="skills"
              name="skills"
              value={input.skills}
              onChange={changeEventHandler}
            />
          </div>

          {/* Resume File */}
          <div>
            <Label htmlFor="file">Resume (PDF)</Label>
            <Input
              id="file"
              name="file"
              type="file"
              accept="application/pdf"
              
              onChange={changeEventHandler}
            />
          </div>

          {/* Submit Button */}
          <div className="pt-2">
            <Button type="submit" disabled={loading}>
              {loading ? "Updating..." : "Update Profile"}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
};

export default UpdateProfileDialog;
