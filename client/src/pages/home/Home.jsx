import React, { useEffect, useState } from 'react'
import Searchbar from '../searchBar/Searchbar'
import axios from 'axios';

function Home() {
    const [todo,setTodo]=useState([]);

    const fetchData=async()=>{
        try {
           const res= await axios.get("http://localhost:7000/api/tasks/get");
           setTodo(res.data); 
        } catch (error) {
          console.log(error)  
        }
    }

    const handleDelete=async(id)=>{
      try {
       const res = await axios.delete(`http://localhost:7000/api/tasks/delete/${id}`);
        console.log(res.data);
        fetchData();
      } catch (error) {
        console.log(error)  
      }
    }

    useEffect(()=>{
        fetchData();
    },[])

  return (
    <div className=' bg-gray-200 h-screen flex justify-center items-center '>
        <div className="div bg-white p-5 rounded-xl showdow-xl">
            <h1 className='flex justify-center py-4 text-2xl font-bold'>Todo-app</h1>
            <Searchbar fetchData={fetchData}/>
            <div className="div ">
                {
                    todo.length===0 ?
                    <h1 className='px-3 py-2 m-3 rounded-xl outline-non bg-gray-200'>No Record</h1>
                    :
                    todo.map((item)=>{
                        return <div key={item._id} className="div flex justify-between cursor-pointer my-2 px-3 py-2 rounded-xl outline-non bg-black text-white">
                          {item.title}
                          <span onClick={()=>handleDelete(item._id)}>X</span>
                        </div>
                    })
                }
            </div>
        </div>
    </div>
  )
}

export default Home