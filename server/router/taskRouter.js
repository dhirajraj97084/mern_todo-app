import express from "express"
import { Task2 } from "../models/taskModels.js";

const router=express.Router()


router.post('/create',async(req,res)=>{
    const {title}=req.body;
    try {
      if(!title){
        res.status(400).json({message:"title is required"});
      }
        const newTask=new Task2({title})

        await newTask.save();

        res.status(200).json(newTask); 

    } catch (error) {
       res.status(500).json({message:"server error"}); 
    }
})


router.get('/get',async(req,res)=>{
    try {
        const tasks=await Task2.find();
        res.status(200).json(tasks);
    } catch (error) {
         res.status(500).json({message:"server error"}); 
    }
})

router.delete('/delete/:id', async (req, res) => {
  try {
    const { id } = req.params;

    const deletedTask = await Task2.findByIdAndDelete(id);

    if (!deletedTask) {
      return res.status(404).json({ message: "Task not found" });
    }

    res.status(200).json({ message: "Task deleted successfully", deletedTask });
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
});



export default router;