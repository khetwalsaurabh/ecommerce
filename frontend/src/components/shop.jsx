import axios from "axios";
import React from "react";
import { useEffect } from "react";
import { useState } from "react";
import { useNavigate } from "react-router-dom";


const ShopAllproduct = () => {

    const navigate = useNavigate();
    const [formData, setFormData] = useState([]);

    const apiUrl = import.meta.env.VITE_API_URL || 'http://localhost:3000';

    const getData = async () => {
        try {

            const response = await axios.get(`${apiUrl}/api/getAllProduct`)
            setFormData(response.data);

        } catch (err) {
            console.log(err);
            alert("data fetching failed")
        }
    }

    useEffect(() => {
        getData()
    }, []);


    const ProductDetails = (id) => {
        navigate(`/getallproductdetail/${id}`)
    };

    return(
        <>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 px-4 mt-10">
                {formData.map((data, index) => (
                    <div key={index} className="bg-white shadow rounded-xl p-4 text-center" onClick={() => ProductDetails(data._id)}>
                        <div className="bg-[#d0d0d0] w-full h-[250px] flex items-center justify-center overflow-hidden">
                            <img
                                src={`${apiUrl}/${data.image1.replace(/\\/g, '/')}`}
                                alt={data.name}
                                className="object-cover h-full w-full"
                            />

                        </div>
                        <div className="mt-3">
                            <h1 className="font-bold text-lg">{data.name}</h1>
                            <p className="text-gray-500 text-sm">{data.material}</p>
                            <p className="text-base mt-1">
                                ₹{data.price} <span className="line-through text-red-500 ml-2">₹{data.originalPrice}</span>
                            </p>
                        </div>
                    </div>

                ))}
            </div>


        </>
    )
}

export default ShopAllproduct;