import mongoose, { connect } from "mongoose";

const connectDb=async()=>{
    try {
       await connect('mongodb+srv://dhirajraj97084_db_user:todoapp123@cluster0.0ynicmu.mongodb.net/');
       console.log("database connected successfully") ;
    } catch (error) {
       console.log("database connection failed") 
    }
}

export default connectDb;