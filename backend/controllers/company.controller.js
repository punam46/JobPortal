import { Company } from "../models/company.model.js";
import cloudinary from "../utils/cloudinary.js";
import getDataUri from "../utils/datauri.js";

export const registerCompany = async (req, res) => {
    try {
       const {companyName } = req.body;

        if (!companyName) {
            return res.status(400).json({
                message: "Company name is required",
                success:false
            })
        }
        
        

        let company = await Company.findOne({companyName });
        if (company) {
            return res.status(400).json({
                message: "company already exists!",
                success:false
            })
        }
        company = await Company.create({
          companyName,
           userId:req.id
        })
        return res.status(201).json({
            message: "Company registerd succesfully",
            company,
            success:true
        })
    } catch (error) {
        console.log(error)
        return res.status(500).json({
        message: "Internal server error",
        success: false
    });
        
    }
}

export const getCompany = async (req, res) => {
    try {
        const userId = req.id;
        const companies = await Company.find({userId:req.id});
        if (!companies) {
      return res.status(404).json({
        // message: "Company not found",
        // success: false
        companies: companies || [],
            success: true
      });
    }
        return res.status(200).json({
            companies,
            success:true
        })
    } catch (error) {
        console.log(error)
        return res.status(500).json({
        message: "Internal server error",
        success: false
    });
    }
    
}
//Get company by id
export const getCompanyById = async (req, res) => {
    try {
        const userId=req.id;
        const companies = await Company.find({ userId });
        if (!companies || companies.length === 0) {
           

            return res.status(404).json({
                message: "Company are not found",
                success: false
            }) 
        }
        return res.status(200).json({
            companies,
            success:true

        })
    } catch (error) {
        console.log(error)
        return res.status(500).json({
        message: "Internal server error",
        success: false
    });
    }
    
}

// export const updateCompany = async (req, res) => {
//     try {
//         const { companyName, description, website, location} = req.body
//         console.log(companyName,description,website,location)
//        const file = req.file;
//         //Cloudinary
//         const fileUri = getDataUri(file)
//         const cloudResponse = await cloudinary.uploader.upload(fileUri.content);

//         const logo = cloudResponse.secure_url;
//         const updateData = {companyName, description, website, location} 
//         const company = await Company.findByIdAndUpdate(req.params.id, updateData, { new: true });

//         if (!company) {
//             return res.status(404).json({
//                 message: "Companies are not found",
//                 success: false
//             })
//         }
//         return res.status(200).json({
//             message: "Company information Updated",
//             company,
//             success: true
//         })
        
//     } catch (error) {
//         console.log(error)
//         return res.status(500).json({
//         message: "Internal server error",
//         success: false
//     });
//     }
    
// }

export const updateCompany = async (req, res) => {
    try {
        const { companyName, description, website, location } = req.body;
        const file = req.file;

        let logo;
        if (file) {
            const fileUri = getDataUri(file);
            const cloudResponse = await cloudinary.uploader.upload(fileUri.content);
            logo = cloudResponse.secure_url;
        }

        const updateData = { companyName, description, website, location};
        if (logo) updateData.logo = logo;

        const company = await Company.findByIdAndUpdate(req.params.id, updateData, { new: true });

        if (!companyName) {
            return res.status(404).json({
                message: "Company not found",
                success: false
            });
        }

        return res.status(200).json({
            message: "Company information updated",
            company,
            success: true
        });

    } catch (error) {
        console.log(error.message);
        return res.status(500).json({
            message: "Internal server error",
            success: false
        });
    }
}
