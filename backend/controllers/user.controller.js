// import bcrypt from "bcrypt";
// import jwt from "jsonwebtoken";
// import { User } from "../models/user.model.js";
// import cloudinary from "../utils/cloudinary.js";
// import getDataUri from "../utils/datauri.js";



// export const register = async (req, res) => {
//     try {
//         const { fullName, email, phoneNumber, password, role } = req.body
//         if (!fullName || !email || !phoneNumber || !password || !role) {
//             return res.status(400).json({
//                 message: "Something is missing",
//                 success: false,
//             });
//         };

//         const file = req.file;
//         const fileUri = getDataUri(file)
//         const cloudResponse = await cloudinary.uploader.upload(fileUri)
        
//         const user = await User.findOne({ email });
//         if (user) {
//             return res.status(400).json({
//                 message: "User already exist with this email",
//                 success: false
//             })
//         }
//         const hashedPassword = await bcrypt.hash(password, 10)
//         await User.create({
//             fullName,
//             email,
//             phoneNumber,
//             password: hashedPassword,
//             role,
//             profile: {
//                 profilePhoto: cloudResponse.secure_url,
//             }
        

//         })

//         return res.status(201).json({
//             message: "Account created succesfully",
//             success: true
//         })
        
//     } catch (error) {
//         console.error(error); // helpful for debugging
//         return res.status(500).json({
//             message: "Internal server error",
//             success: false
//         });
//     }

// }


// export const login = async (req, res) => {
//     try {
//         const { email, password, role } = req.body;
//         if (!email || !password || !role) {
//             return res.status(400).json({
//                 message: "Something is missing",
//                 success: false,
            
//             })
//         }
//         let user = await User.findOne({ email });
//         if (!user) {
//             return res.status(400).json({
//                 message: "Incorrect email or password",
//                 success:false,
//             })
//         }
//         const isPasswordMatch = await bcrypt.compare(password, user.password)
//          if (!isPasswordMatch) {
//             return res.status(400).json({
//                 message: "Incorrect email or password",
//                 success:false,
//             })
//         }
//         //Check the role is correct or not
//         if (role !== user.role) {
//             return res.status(400).json({
//                 message: "Incorrect email or password",
//                 success: false,

//             })
//         }
//         const tokenData = {
//             userId:user._id
//         }
//         const token = await jwt.sign(tokenData, process.env.JWT_SECRET, { expiresIn: '1d' })

//         user = {
//             _id: user._id,
//             fullName: user.fullName,
//             email: user.email,
//             phoneNumber: user.phoneNumber,
//             role: user.role,
//             profile:user.profile
//         }
        
//         return res.status(200).cookie("token", token, { maxAge: 1 * 24 * 60 * 60 * 1000, httpOnly: true, sameSite: 'strict' }).json({
//             message: `Welcome Back ${user.fullName}`,
//             success: true,
//             user
//         })
//     } catch (error) {
//         console.log(error)
        
//     }
    
// }

// export const logout = async (req, res) => {
//     try {
//         return res.status(200).cookie("token", "", { maxAge: 0 }).json({
//             message: "Logged out Succesfully",
//             success: true
//         })
        
    
    
//     } catch (error) {
//         console.error(error);
//         return res.status(500).json({
//             message: "Internal server error",
//             success: false,
//         });
//     }
// }



// export const updateProfile = async (req, res) => {
//     try {
//         const { fullName, email, phoneNumber, bio, skills } = req.body
//         const file = req.file;
//         const fileUri = getDataUri(file)
//         const cloudResponse=await cloudinary.uploader.upload(fileUri)

//         //cloudinary is coming
//         let skillsArray;
//         if (skills) {
//             skillsArray=skills.split(",")
//         }
       
//         const userId = req.user.id;

//         let user = await User.findById(userId)
        
//         if (!user) {
//             return res.status(400).json({
//                 message: "User not found",
//                 success: false,
            
//             })
//         }
//         if (fullName) user.fullName = fullName
//         if (email) user.email=email
//         if (phoneNumber) user.phoneNumber =phoneNumber
//         if (bio) user.profile.bio=bio
//         if (skills) user.profile.skills=skillsArray
       
        
//         //resume comes later here..
//         if (cloudResponse) {
//             user.profile.resume = cloudResponse.secure_url  //save the cloudinary url
//             user.profile.resumeOriginalName=fileUri.originalname
//         }
        
//         await user.save()

//           user = {
//             _id: user._id,
//             fullname: user.fullName,
//             email: user.email,
//             phoneNumber: user.phoneNumber,
//             role: user.role,
//             profile:user.profile
//         }
//         return res.status(200).json({
//             message: "Profile updated succesfully",
//             user,
//             success:true
//         })
        
//     } catch (error) {
//         return res.status(500).json({
//         message: "Server error",
//         success: false
//     });
        
//     }
    
// }


import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import { User } from "../models/user.model.js";
import cloudinary from "../utils/cloudinary.js";
import getDataUri from "../utils/datauri.js";

export const register = async (req, res) => {
    try {
        const { fullName, email, phoneNumber, password, role } = req.body;

        if (!fullName || !email || !phoneNumber || !password || !role) {
            return res.status(400).json({
                message: "All fields are required",
                success: false,
            });
        }

        // file is optional, check existence
        let profilePhotoUrl = "";
        if (req.file) {
            const fileUri = getDataUri(req.file);
            const cloudResponse = await cloudinary.uploader.upload(fileUri);
            profilePhotoUrl = cloudResponse.secure_url;
        }

        const existingUser = await User.findOne({ email });
        if (existingUser) {
            return res.status(400).json({
                message: "User already exists with this email",
                success: false
            });
        }

        const hashedPassword = await bcrypt.hash(password, 10);

        await User.create({
            fullName,
            email,
            phoneNumber,
            password: hashedPassword,
            role,
            profile: {
                profilePhoto: profilePhotoUrl
            }
        });

        return res.status(201).json({
            message: "Account created successfully",
            success: true
        });

    } catch (error) {
        console.error("Error in register:", error);
        return res.status(500).json({
            message: "Internal server error",
            success: false,
            error: error.message  // optionally include for debugging (remove in prod)
        });
    }
};

export const login = async (req, res) => {
    try {
        const { email, password, role } = req.body;
        if (!email || !password || !role) {
            return res.status(400).json({
                message: "All fields are required",
                success: false,
            });
        }

        const userRecord = await User.findOne({ email });
        if (!userRecord) {
            return res.status(400).json({
                message: "Incorrect email or password",
                success: false,
            });
        }

        const isPasswordMatch = await bcrypt.compare(password, userRecord.password);
        if (!isPasswordMatch) {
            return res.status(400).json({
                message: "Incorrect email or password",
                success: false,
            });
        }

        if (role !== userRecord.role) {
            return res.status(400).json({
                message: "Incorrect email or password",
                success: false,
            });
        }

        const token = jwt.sign({ userId: userRecord._id }, process.env.JWT_SECRET, {
            expiresIn: '3d'
        });

        const user = {
            _id: userRecord._id,
            fullName: userRecord.fullName,
            email: userRecord.email,
            phoneNumber: userRecord.phoneNumber,
            role: userRecord.role,
            profile: userRecord.profile
        };

        return res
            .cookie("token", token, {
                maxAge: 24 * 60 * 60 * 1000,
                httpOnly: true,
                sameSite: 'strict'
            })
            .status(200)
            .json({
                message: `Welcome Back ${user.fullName}`,
                success: true,
                user
            });

    } catch (error) {
        console.error("Error in login:", error);
        return res.status(500).json({
            message: "Internal server error",
            success: false,
            error: error.message
        });
    }
};

export const logout = async (req, res) => {
    try {
        return res
            .cookie("token", "", { maxAge: 0 })
            .status(200)
            .json({
                message: "Logged out successfully",
                success: true
            });
    } catch (error) {
        console.error("Error in logout:", error);
        return res.status(500).json({
            message: "Internal server error",
            success: false
        });
    }
};

export const updateProfile = async (req, res) => {
    try {
        const { fullName, email, phoneNumber, bio, skills } = req.body;

        let resumeUrl = "";
        if (req.file) {
            const fileUri = getDataUri(req.file);
            const cloudResponse = await cloudinary.uploader.upload(fileUri);
            resumeUrl = cloudResponse.secure_url;
        }

        const userId = req.user?.id;
        if (!userId) {
            return res.status(401).json({
                message: "Not authenticated",
                success: false
            });
        }

        const user = await User.findById(userId);
        if (!user) {
            return res.status(404).json({
                message: "User not found",
                success: false
            });
        }

        if (fullName) user.fullName = fullName;
        if (email) user.email = email;
        if (phoneNumber) user.phoneNumber = phoneNumber;
        if (bio) user.profile.bio = bio;
        if (skills) user.profile.skills = skills.split(",");

        if (resumeUrl) {
            user.profile.resume = resumeUrl;
            // if getDataUri returns originalname
            user.profile.resumeOriginalName = req.file?.originalname;
        }

        await user.save();

        const userOut = {
            _id: user._id,
            fullName: user.fullName,
            email: user.email,
            phoneNumber: user.phoneNumber,
            role: user.role,
            profile: user.profile
        };

        return res.status(200).json({
            message: "Profile updated successfully",
            success: true,
            user: userOut
        });

    } catch (error) {
        console.error("Error in updateProfile:", error);
        return res.status(500).json({
            message: "Server error",
            success: false,
            error: error.message
        });
    }
};
