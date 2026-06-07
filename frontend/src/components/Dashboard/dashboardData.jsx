import React from "react";
import { Outlet, useNavigate } from "react-router-dom";
import { RiDashboardHorizontalFill } from "react-icons/ri";
import { AiOutlineDashboard } from "react-icons/ai";
import { FaUser } from "react-icons/fa";
import { LuLogOut } from "react-icons/lu";
import { FaUserCircle } from "react-icons/fa";
import { IoMdCart } from "react-icons/io";
import { useState } from "react";
import { useEffect } from "react";

const DashboardData = () => {

  const navigate = useNavigate()
  const userData = JSON.parse(localStorage.getItem("user") || "{}");
  const userName = userData.username || "User";

  const handleLogout = () => {
    localStorage.removeItem("user");
    localStorage.removeItem("token");
    navigate("/userLogin");
  };


    return(
        <>

        <div className="w-full h-20 bg-[white] flex shadow-md">

            <div className="h-20 w-[20%] flex justify-start items-center pl-6"><AiOutlineDashboard className="text-3xl text-[#5d0ec0] "/> <h1 className="text-2xl pl-2 font-semibold">Dashboard</h1></div>
            <div className="h-20 w-[55%] "></div>
            <div className="h-20 w-[15%] flex justify-center items-center "><div className="h-12 w-45 bg-[#F2F7FF] rounded-md flex justify-start items-center pl-4"> <FaUser className="text-[#5d0ec0]"/> <h1 className="pl-2 text-[black] font-medium">Welcome, {userName}</h1></div></div>
            <div className="h-20 w-[10%] flex justify-center items-center"><div className="h-12 w-25 bg-[#F2F7FF] rounded-md flex justify-center items-center"><LuLogOut className="text-[#5d0ec0]" /> <h1 className="pl-1 text-[black] font-medium"><button onClick={handleLogout}>Logout</button></h1></div></div>

        </div>

            {/* ///////////////////////////////////////////// */}

        <div className="w-full h-screen flex">
            <div className="w-[20%] cursor-pointer">
                <div className="h-15 list-none flex justify-start items-center pl-2 pt-8"> <FaUserCircle className="text-4xl mt-2 text-[#5d0ec0]" /> <div className="h-18 w-10 "><div className="h-9 w-50  pl-2 pt-4 font-medium">{userName}</div> <div className="h-9 w-52 pl-2 text-[#808080] font-medium">{userData.email || "user@example.com"}</div> </div></div><hr className="mt-8 text-[#808080] border-t-[2px]"/>
                <div className="h-14 list-none flex justify-start items-center pl-5 mt-4 hover:bg-[#F2F7FF]"> <RiDashboardHorizontalFill className="text-[#5d0ec0]"/><li className="pl-2 text-[#808080] font-medium">Dashboard</li> </div>
                <a href="/dashboardData/all-products"> <div className="h-14 list-none flex justify-start items-center pl-5 mt-4 hover:bg-[#F2F7FF]"> <IoMdCart className="text-[#5d0ec0]" /><li className="pl-2 text-[#808080] font-medium">Add product</li> </div></a>
                <a href="/dashboardData/homeProducts"><div className="h-14 list-none flex justify-start items-center pl-5 mt-4 hover:bg-[#F2F7FF]"> <RiDashboardHorizontalFill className="text-[#5d0ec0]" /><li className="pl-2 text-[#808080] font-medium">Add Home Products </li> </div></a>
                <a href="/dashboardData/users"> <div className="h-14 list-none flex justify-start items-center pl-5 mt-4 hover:bg-[#F2F7FF]"> <RiDashboardHorizontalFill className="text-[#5d0ec0]" /><li className="pl-2 text-[#808080] font-medium">Users</li> </div></a>
                <div className="h-14 list-none flex justify-start items-center pl-5 mt-4 hover:bg-[#F2F7FF]"> <RiDashboardHorizontalFill className="text-[#5d0ec0]" /><li className="pl-2 text-[#808080] font-medium">Dashboard</li> </div>
                <div className="h-14 list-none flex justify-start items-center pl-5 mt-4 hover:bg-[#F2F7FF]"> <RiDashboardHorizontalFill className="text-[#5d0ec0]" /><li className="pl-2 text-[#808080] font-medium">Dashboard</li> </div>
            </div>


            {/* ///////////////////////////////////////////// */}
            <div className="w-[80%] bg-[#F2F7FF]">
                <Outlet />
            </div>
        </div>


      

        </>
    )
}

export default DashboardData;
