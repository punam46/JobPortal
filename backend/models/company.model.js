import mongoose from "mongoose";

const companySchema = new mongoose.Schema({
    companyName: {
        type: String,
        required:true,
        unique:true  
    },

    description: {
        type: String,
        
    },

    website: {
        type: String,
       
    },
    location: {
        type: String,
       
    },
    logo: {
        type: String,
        required:false
    },
    userId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true
        
    }
     
        
},{timestamps:true})

export const Company = mongoose.model("Company", companySchema)




//http://localhost:5000/api/v1/company/register
//http://localhost:5000/api/v1/company/get/
//http://localhost:5000/api/v1/company/get/68ca3f28e90ab4a1554a7078
//http://localhost:5000/api/v1/company/update/68ca3f28e90ab4a1554a7078
//http://localhost:5000/api/v1/job/post get the all job
//http://localhost:5000/api/v1/job/get  get the jon name
//http://localhost:5000/api/v1/job/getadminjobs  //get the admin jobs