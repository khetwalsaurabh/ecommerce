import React from "react";

const Footer = () => {
    return (
        <>

            <div className="h-100 w-full bg-[white] hidden md:block">
                <div className="h-70 w-full flex pt-5">
                    <div className="h-70 w-full">
                        <div className="h-35 w-full pt-6 pl-7">
                            <h1 className="font-medium text-2xl">HOUSE OF BLANKS</h1>
                            <p className="mt-1 leading-[1.4]">House of Blanks is a factory brand produced by Roopa Knitting Mills, the makers of the world's highest quality knit fabrics and apparel.</p>
                        </div>
                        <div className="h-35 w-full p-3 pl-7">
                            <h1 className="font-medium text-xl underline decoration-[1px] cursor-pointer">Social</h1>
                            <a href="">Instagram</a>
                        </div>
                    </div>
                    <div className="h-70 w-full pt-8 pl-15 list-none leading-[2]">
                        <h1 className="font-medium text-xl">Information</h1>
                        <li className="mt-1">Size Guide</li>
                        <li>FQA</li>
                        <li>Wholesale</li>
                        <li>Contact</li>
                        <li>Shipping & Return</li>
                    </div>
                    <div className="h-70 w-full pt-10">
                        <h1 className="font-medium text-xl">Join our newsletter to stay up to date on features and releases.</h1>
                        <input
                            type="search"
                            className="border-0 border-b border-black focus:outline-none focus:border-b-2 focus:border-black w-80 mt-3"
                            placeholder="Enter your email"
                        />
                        <div className="flex mt-5">
                        <input type="radio" /><p className="ml-2">I have read and accept the terms and conditions.</p>
                        </div>
                    </div>
                </div>
                <hr className="mr-4 ml-4" />
                <div className="h-20 w-full flex">
                    <div className="w-full h-20 flex justify-start items-center pl-10">
                        <p>@ 2025 House Of Blanks. All Rights Reserved</p>
                    </div>
                    <div className="w-full h-20 flex list-none justify-end items-center pr-12">
                        <li className="mr-6">Terms of Service</li>
                        <li>Privacy & Policy</li>
                    </div>
                </div>
            </div>

            {/* //// */}

              <div className="h-205 w-full flex flex-col bg-[white] md:hidden">
                <div className="h-60 w-full flex flex-col pt-5">
                    <div className="h-70 w-full">
                        <div className="h-35 w-full pt-6 pl-7 pr-2">
                            <h1 className="font-medium text-2xl">HOUSE OF BLANKS</h1>
                            <p className="mt-1 leading-[1.4] ">House of Blanks is a factory brand produced by Roopa Knitting Mills, the makers of the world's highest quality knit fabrics and apparel.</p>
                        </div>
                        <div className="h-35 w-full p-3 pl-7">
                            <h1 className="font-medium text-xl underline decoration-[1px] cursor-pointer">Social</h1>
                            <a href="">Instagram</a>
                        </div>
                    </div>
                    <div className="h-50 w-full pl-5 list-none leading-[2]">
                        <h1 className="font-medium text-xl">Information</h1>
                        <li className="mt-1">Size Guide</li>
                        <li>FQA</li>
                        <li>Wholesale</li>
                        <li>Contact</li>
                        <li>Shipping & Return</li>
                    </div>
                    <div className="pt-10 w-full pl-5 pr-5">
                        <h1 className="font-medium text-xl">Join our newsletter to stay up to date on features and releases.</h1>
                        <input
                            type="search"
                            className="border-0 border-b border-black focus:outline-none focus:border-b-2 focus:border-black w-80 mt-3"
                            placeholder="Enter your email"
                        />
                        <div className="flex mt-5">
                        <input type="radio" /><p className="ml-2">I have read and accept the terms and conditions.</p>
                        </div>
                    </div>
                </div>
                <hr className="mr-8 ml-4" />
                <div className="h-80 mt-120 w-full flex flex-col">
                    <div className="w-full h-10 flex list-none justify-center items-center">
                        <li className="mr-6">Terms of Service</li>
                        <li>Privacy & Policy</li>
                    </div>
                    <div className="w-full h-10 flex justify-center items-center">
                        <p>@ 2025 House Of Blanks. All Rights Reserved</p>
                    </div>
                    
                </div>
            </div>



        </>
    )
}

export default Footer;