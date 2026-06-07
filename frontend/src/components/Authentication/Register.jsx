import axios from "axios";
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";


const Register = () => {

    const navigate = useNavigate()

    const [formData, setForm] = useState({
        username: "",
        email: "",
        password: "",
        conpassword: ""
    })

    const handleChange = (e) => {
        setForm({ ...formData, [e.target.name]: e.target.value });
    }

    const apiUrl = import.meta.env.VITE_API_URL || 'http://localhost:3000';

    const signup = async (e) => {
        e.preventDefault();

        if (formData.password !== formData.conpassword) {
            alert("password and confirm password is not equal")
            return;
        }

        if (!formData.username || !formData.email || !formData.password) {
            alert("All fields are required!");
            return;
        }

        try {

            const response = await axios.post(`${apiUrl}/api/registerUser`, formData);
            // alert(response.data.message);
             if (response.status === 200) {
                 alert("You are signed successfully")
                 navigate("/verifyEmail")
             }
           

        } catch (err) {
            if (err.response?.data) {
                const { message, error } = err.response.data;
                alert(message || error || "Registration failed");
            } else {
                alert("Network or server error");
            }
        }
    }


    return (
        <>
       
        <div className="pt-10 pl-10 bg-[#f2f2f2] ">
           <a href="" className="text-gray-500 font-thin underline">HOME</a><span className="font-thin">/</span> <a href="" className="text-gray-500 font-thin underline" >Create Account</a>
        </div>
        <div className="h-110 w-full bg-[#f2f2f2] flex flex-col items-center pt-2">
            <h1 className="text-4xl ">Create account</h1>
            <form onSubmit={signup} className="flex flex-col w-full items-center justify-center">
                <input type="text" name="username" value={formData.username} onChange={handleChange} placeholder="username" className="border-[1px] h-10 w-90 pl-3 bg-[white] mt-10" />
                <input type="email" name="email" value={formData.email} onChange={handleChange} placeholder="email" className="border-[1px] h-10 w-90 pl-3 bg-[white] mt-5" />
                <input type="password" name="password" value={formData.password} onChange={handleChange} placeholder="password" className="border-[1px] h-10 w-90 pl-3 bg-[white] mt-5" />
                <input type="password" name="conpassword" value={formData.conpassword} onChange={handleChange} placeholder="password" className="border-[1px] h-10 w-90 pl-3 bg-[white] mt-5" />
                <button type="submit" className="h-10 w-90 bg-[#231f20] rounded-full mt-5 text-white" >Register</button>
            </form>

        </div> 

     
        </>
    )
}

export default Register;