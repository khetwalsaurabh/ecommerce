import React, { useState } from "react";
import { IoCartOutline } from "react-icons/io5";
import { CiSearch } from "react-icons/ci";
import { IoMenuOutline } from "react-icons/io5";
import { useEffect } from "react";


const Header = () => {

    const [show, setShow] = useState(false);
    const [searchU, setSearch] = useState(false);
    const [user, setUser] = useState(null);

    useEffect(() => {
        const storedUser = localStorage.getItem('user');
        if (storedUser) {
            setUser(JSON.parse(storedUser));
        }
    }, []);

    const handleLogout = () => {
        localStorage.removeItem("user");
        localStorage.removeItem('token');
        setUser(null);
        alert("You have logedout");
    }

    return (
        <>

            <div className="h-35 hidden md:block">
                <div className="flex">
                <div className="h-10 w-full bg-[#dfd8ce] flex items-center font-thin pl-125">SUMMER SALE: SAVE UP TO 50% OFF</div>
                    <div className="h-10 w-70 bg-[#dfd8ce] pt-2">

                        {user ? (
                            <div className="flex items-center gap-2">
                                <span className="text-gray-700">Hi, {user.username}</span>
                                <button
                                    onClick={handleLogout}
                                    className="text-red-500 hover:underline"
                                >
                                    Logout
                                </button>
                            </div>
                        ) : (
                            <div className="flex items-center gap-2">
                                <a href="/userLogin" className="hover:underline">Login</a>
                                <span>/</span>
                                <a href="/userLogin" className="hover:underline">Admin</a>
                            </div>
                        )}

                    </div>
                    </div>

                <div className="h-25 w-full bg-[#f2f2f2] flex justify-evenly items-center">
                    <div className="h-30 w-1/3 flex justify-around list-none items-center font-light">
                        <a href="/shopallproduct"><li>Shop</li></a>
                        <li>About</li>
                        <li>Wholesale</li>
                    </div>
                    <div className="w-1/3 h-30 flex justify-center items-center text-3xl ">
                        <a href="/"><h1>House of Blanks</h1></a>
                    </div>
                    <div className="w-1/3 h-30 flex justify-around items-center list-none font-light cursor-pointer">
                        <li onClick={() => setSearch(!searchU)}>Search</li>
                        <a href="/userLogin"> <li>Account</li> </a>
                        <a href="/cart"> <li>Cart</li> </a>
                    </div>
                </div>
            </div>

            {/* ///// */}

            <div className="h-35 w-full md:hidden">
                <div className="h-10 w-full bg-[#dfd8ce] flex justify-center items-center font-thin whitespace-nowrap overflow-hidden text-ellipsis">SUMMER SALE: SAVE UP TO 50% OFF</div>
                <div className="h-25 w-full bg-[#f2f2f2] flex justify-evenly items-center">
                    <div className="h-30 w-1/3 flex justify-around list-none items-center font-light">

                        <IoMenuOutline onClick={() => setShow(!show)} />

                    </div>
                    <div className="w-1/3 h-30 flex justify-center items-center font-medium text-3xl">
                        <h1 className="whitespace-nowrap overflow-hidden text-ellipsis text-lg sm:text-xl md:text-2xl lg:text-3xl">
                            House of Blanks
                        </h1>
                    </div>
                    <div className="w-1/3 h-30 flex justify-evenly items-center list-none">
                        <IoCartOutline />
                        <CiSearch onClick={() => setSearch(!searchU)} />
                    </div>
                </div>
            </div>

            {show && (
                <div className="h-25 w-full list-none bg-[#dfd8ce] cursor-pointer">
                    <li className="border-1 border-white p-1">Shop</li>
                    <li className="border-1 border-white p-1">About</li>
                    <li className="border-1 border-white p-1">Wholesale</li>
                </div>
            )}

            {/* search */}


            {searchU && (
                <div className="w-full h-25 bg-[#dfd8ce] pl-5 pr-5 pt-2">
                    <input type="search" placeholder="Search here" className=" w-full border-white border-1 border-t-[0] border-l-[0] border-b-[1px] border-r-[0] h-15 focus:outline-none" />
                </div>
            )}

        </>
    )
}

export default Header;