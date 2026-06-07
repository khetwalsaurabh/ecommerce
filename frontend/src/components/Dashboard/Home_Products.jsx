import axios from "axios";
import React from "react";
import { useEffect } from "react";
import { useState } from "react";
import { useNavigate } from "react-router-dom";


const HomePRoducts = () => {

    const navigate = useNavigate();
    const [formData, setFormData] = useState([]);

    const apiUrl = import.meta.env.VITE_API_URL || 'http://localhost:3000';

    const getData = async () => {
        try {

            const response = await axios.get(`${apiUrl}/api/getProduct`)
            setFormData(response.data);

        } catch (err) {
            console.log(err);
            alert("data fetching failed")
        }
    }

    useEffect(() => {
        getData()
    }, []);

     const EditHomeproduct = (id) => {
        navigate(`/dashboardData/editHomeproduct/${id}`)
    }

     const deleteProduct = async (id) => {
        try {
            await axios.delete(`${apiUrl}/api/deletehomeProduct/${id}`);
            setFormData((prevProducts) => prevProducts.filter(p => p._id !== id));
            alert("Product deleted successfully");
        } catch (err) {
            console.error(err);
            alert("Failed to delete product");
        }
    };
    


    return (
        <>
        
            <div className="w-full bg-[#F2F7FF] flex flex-col items-center pt-5">
                <div className="h-20 w-[98%] bg-white mb-2 rounded-xl shadow-lg">
                   <a href="/dashboardData/product"> <button className="h-10 w-50 bg-[red] rounded-xl text-[white]">Add Home page product</button></a>
                </div>

                {/* Horizontal scroll wrapper */}
                <div className="w-[98%] overflow-x-auto">
                    <table className="min-w-[1200px] border-collapse border border-gray-300 shadow-lg rounded-lg">
                        <thead className="bg-[#5d0ec0] h-12 text-white">
                            <tr>
                                <th className="p-3 text-left ">Image</th>
                                <th className="p-3 text-left ">Name</th>
                                <th className="p-3 text-left ">Material</th>
                                <th className="p-3 text-left ">Price</th>
                                <th className="p-3 text-left ">Original Price</th>
                                <th className="p-3 text-left ">Edit</th>
                                <th className="p-3 text-left ">Delete</th>
                               
                            </tr>
                        </thead>
                        <tbody>
                            {formData.map((data, index) => (
                                <tr key={index} className={`${index % 2 === 0 ? 'bg-[#E5E4E2]' : 'bg-white'}`}>
                                    <td className="p-3 ">
                                        <img
                                            src={`${apiUrl}/${data.image1.replace(/\\/g, '/')}`}
                                            alt={data.name}
                                            className="object-cover rounded-full h-10 w-10"
                                        />
                                    </td>
                                    <td className="p-3 ">{data.name}</td>
                                    <td className="p-3 ">{data.material}</td>
                                    <td className="p-3 ">{data.price}</td>
                                    <td className="p-3 ">{data.originalPrice}</td>
                                    <td className="p-3 "><button onClick={() => EditHomeproduct(data._id)}>Edit</button></td>
                                    <td className="p-3 "><button onClick={() => deleteProduct(data._id)}>Delete</button></td>
                                
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>

        </>
    )
}

export default HomePRoducts;