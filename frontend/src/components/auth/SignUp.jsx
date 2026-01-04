import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import axios from "axios";
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { toast } from "sonner";
import { USER_API_END_POINT } from "../../utils/constant";
import Navbar from "../shared/Navbar";

const SignUp = () => {
    const [input, setInput] = useState({
        fullName: "",
        email: "",
        phoneNumber: "",
        password: "",
        role: "",
        file: null, // for image
    });

    const navigate = useNavigate();

    const changeEventHandler = (e) => {
        setInput({ ...input, [e.target.name]: e.target.value });
    };

    const changeFileHandler = (e) => {
        setInput({ ...input, file: e.target.files[0] });
    };

    const submitHandler = async (e) => {
        e.preventDefault();

        const { fullName, email, phoneNumber, password, role, file } = input;

        // Basic validation
        if (!fullName || !email || !phoneNumber || !password || !role ) {
            toast.error("Please fill in all fields.");
            return;
        }

        // 👇 Create formData
        const formData = new FormData();
        formData.append("fullName", fullName);
        formData.append("email", email);
        formData.append("phoneNumber", phoneNumber);
        formData.append("password", password);
        formData.append("role", role);
        if (file) {
            formData.append("file", file);
        }

        try {
            const res = await axios.post(`${USER_API_END_POINT}/register`, formData, {
                headers: {
                    "Content-Type": "multipart/form-data",
                },
                withCredentials: true,
            });

            if (res.data.success) {
                toast.success(res.data.message);
                navigate("/login");
            }
        } catch (error) {
            console.log(error);
            toast.error(error?.response?.data?.message || "Registration failed.");
        }
    };

    return (
        <div>
            <Navbar />
            <div className="flex items-center justify-center max-w-7xl mx-auto">
                <form
                    onSubmit={submitHandler}
                    className="w-full max-w-xl border border-gray-200 rounded-md p-6 my-10 shadow"
                >
                    <h1 className="font-bold text-2xl mb-6">Sign Up</h1>

                    <div className="mb-4">
                        <Label htmlFor="fullName">Full Name</Label>
                        <Input
                            type="text"
                            id="fullName"
                            name="fullName"
                            value={input.fullName}
                            onChange={changeEventHandler}
                            placeholder="Enter your name"
                        />
                    </div>

                    <div className="mb-4">
                        <Label htmlFor="email">Email</Label>
                        <Input
                            type="email"
                            id="email"
                            name="email"
                            value={input.email}
                            onChange={changeEventHandler}
                            placeholder="Enter your email"
                        />
                    </div>

                    <div className="mb-4">
                        <Label htmlFor="phoneNumber">Phone Number</Label>
                        <Input
                            type="phoneNumber"
                            id="phoneNumber"
                            name="phoneNumber"
                            value={input.phoneNumber}
                            onChange={changeEventHandler}
                            placeholder="Enter your phone number"
                        />
                    </div>

                    <div className="mb-4">
                        <Label htmlFor="password">Password</Label>
                        <Input
                            type="password"
                            id="password"
                            name="password"
                            value={input.password}
                            onChange={changeEventHandler}
                            placeholder="Enter your password"
                        />
                    </div>

                    <div className="mb-4">
                        <Label>Role</Label>
                        <div className="flex gap-6 mt-2">
                            <label className="flex items-center gap-2 cursor-pointer">
                                <Input
                                    type="radio"
                                    name="role"
                                    value="student"
                                    checked={input.role === "student"}
                                    onChange={changeEventHandler}
                                />
                                <span>Student</span>
                            </label>

                            <label className="flex items-center gap-2 cursor-pointer">
                                <Input
                                    type="radio"
                                    name="role"
                                    value="recruiter"
                                    checked={input.role === "recruiter"}
                                    onChange={changeEventHandler}
                                />
                                <span>Recruiter</span>
                            </label>
                        </div>
                    </div>

                    <div className="mb-6">
                        <Label htmlFor="file">Profile Image</Label>
                        <Input
                            type="file"
                            id="file"
                            accept="image/*"
                            onChange={changeFileHandler}
                        />
                    </div>

                    <Button type="submit" className="w-full">
                        Sign Up
                    </Button>

                    <p className="mt-4 text-sm text-center">
                        Already have an account?{" "}
                        <Link to="/login" className="text-cyan-800 font-semibold hover:underline">
                            Login
                        </Link>
                    </p>
                </form>
            </div>
        </div>
    );
};

export default SignUp;
