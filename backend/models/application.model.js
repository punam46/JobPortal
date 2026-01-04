import mongoose from "mongoose";

const applicationSchema = new mongoose.Schema({
    job: {
        type: mongoose.Schema.Types.ObjectId,
        ref:"Job",
        required:true,
         default: [] 
    },

    applicant: {
        

       type: mongoose.Schema.Types.ObjectId,
        ref:"User",
        required:true,
         default: [] 
    },

    status: {
        type: String,
        enum: ['pending', 'accepted', 'rejected'],
        default:"pending"
       
    },
    
     
        
},{timestamps:true})

export const Application=mongoose.model("Application",applicationSchema)