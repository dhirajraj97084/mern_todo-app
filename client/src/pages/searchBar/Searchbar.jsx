import axios from 'axios';
import React, { useEffect, useState } from 'react'

function Searchbar({fetchData}) {
    const [task,setTask]=useState("");


    const handleAddTask=async()=>{
         try {
            const res=await axios.post("http://localhost:7000/api/tasks/create",{title:task});
            console.log("task added successfully",res.data);     
            setTask(" ");   
            fetchData() ;  
         } catch (error) {
            console.log(error);
         }
    }
    useEffect(()=>{
        handleAddTask();
    },[])
  return (
    <div>
        <div className="input  flex gap-4">
            <input value={task} onChange={(e)=>setTask(e.target.value)} className='px-3 py-2 rounded-xl outline-none bg-gray-200' type="text" placeholder='Write your Task' />
            <button onClick={handleAddTask} className='px-5 bg-blue-500 text-white py-2 rounded-xl'>Add</button>
        </div>
    </div>
  )
}

export default Searchbar