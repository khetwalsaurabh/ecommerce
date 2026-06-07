import axios from "axios";
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";


const Login = () => {

    const navigate = useNavigate();

    const [formData, setForm] = useState({
        email:"",
        password:""
    })

    const handleChange = (e) => {
        setForm({...formData, [e.target.name]: e.target.value});
    }

    const apiUrl = import.meta.env.VITE_API_URL || "http://localhost:3000"

    const userLogin = async(e) => {
        e.preventDefault();
        try{
            const response = await axios.post(`${apiUrl}/api/userLogin`,formData);

            if (response.status === 200) {
            alert(response.data.message);

             const userData = {
                    email: response.data.email,
                    username: response.data.name,
                    token: response.data.jwtToken,
                    role: response.data.role,
                    success: response.data.success
                };


                localStorage.setItem("user", JSON.stringify(userData));

              
                localStorage.setItem("token", response.data.jwtToken);

                if (response.data.role === 'admin') {
                    navigate("/dashboardData");
                } else {
                    navigate("/");
                }
            }

        }catch(err){
             alert("Login failed")
        }
    } 

    return(
        <>
        <div className="pt-10 pl-10 bg-[#f2f2f2]">
           <a href="" className="text-gray-500 font-thin underline">HOME</a> <span className="font-thin">/</span> <a href="" className="text-gray-500 font-thin underline" >Account</a>
        </div>
        <div className="h-110 w-full bg-[#f2f2f2] flex flex-col items-center pt-2">
        <h1 className="text-4xl ">Login</h1>
        <form onSubmit={userLogin} className="flex flex-col w-full items-center justify-center" >
            <input type="text" placeholder="email" name="email" value={formData.email} onChange={handleChange} className="border-[1px] h-10 w-90 pl-3 bg-[white] mt-10" />
            <input type="passoword" placeholder="password" name="password" value={formData.password} onChange={handleChange} className="border-[1px] h-10 w-90 pl-3 bg-[white] mt-5" />
            <a href="#"> <p className="mr-55 underline text-sm font-thin mt-2   ">Forgot your password?</p></a>
            <button type="submit" className="h-10 w-90 bg-[#231f20] rounded-full mt-6 text-white" >Login</button>
            <a href="/userRegister"> <p className="mt-5 underline font-thin ">Create account</p></a>
        </form>
        </div> 
        </>
    )
}

export default Login;