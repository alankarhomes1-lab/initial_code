import mongoose, { model } from "mongoose";

const userDetails = new mongoose.Schema({
  firstName:{
    type: String,
    required: true,
  },
  lastName: {
    type: String,
    required: true, 
  },
  email: {
    type: String,
    required: true,
    unique:true
  },
  phoneNumber:{
    type:Number,
    required:true
  },
  password:{
    type:String,
    required:true
  },
  oldPassword:{
    type:String,
  },
  newPassword:{
    type:String
  },
  createdAt:{
     type: Date,
    default: Date.now,
  }
})

export default mongoose.model('User',userDetails)