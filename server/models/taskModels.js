import mongoose, { Schema } from "mongoose";

const taskSchema = new Schema({
   title:{
    type:String,
    required:true
   }
},{timestamps:true})

export const Task2=mongoose.model("Task2",taskSchema);