import axios from "axios";
import React from "react";
import { useEffect } from "react";
import { useState } from "react";


const Users = () => {

    const [formData, setFormData] = useState([]);

    const apiUrl = import.meta.env.VITE_API_URL || "http://localhost:3000";


   const getUser = async() => {
    try{
        const response = await axios.get(`${apiUrl}/api/getuserDetail`);
        setFormData(response.data);
    }catch(err){
        console.log("Internel Error");        
    }
   } 



   useEffect(()=>{
    getUser();
   },[])



    return(
        <>
        
        <div className="w-[98%] overflow-x-auto">
                    <table className="min-w-[1200px] border-collapse border border-gray-300 shadow-lg rounded-lg">
                        <thead className="bg-[#5d0ec0] h-12 text-white">
                            <tr>
                                <th className="p-3 text-left ">Name</th>
                                <th className="p-3 text-left ">email</th>
                                <th className="p-3 text-left ">role</th>
                               
                            </tr>
                        </thead>
                        <tbody>
                            {formData.map((data, index) => (
                                <tr key={index}>                                    
                                    <td className="p-3 ">{data.username}</td>
                                    <td className="p-3 ">{data.email}</td>
                                    <td className="p-3 ">{data.role}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
        
        </>
    )
}

export default Users