import express from "express";
import router from "./router/taskRouter.js";
import cors from "cors"
import connectDb from "./utility/Db.js";

connectDb();
const app=express();
const port=7000;

app.use(cors());
app.use(express.json());

app.use('/api/tasks',router)

app.listen(port,()=>{
    console.log(`server is running on port ${port}`);
})