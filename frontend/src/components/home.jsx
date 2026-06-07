import axios from "axios";
import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";


const Home = () => {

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


    const ProductDetails = (id) => {
        navigate(`/productDetails/${id}`)
    };


    return (
        <>

            {/* main div */}

            <div className="w-full h-[500px] hidden md:block">
                <img src="/img/mainImg.jpg" alt="" className="w-full h-full object-cover" />
            </div>

            <div className="h-30 pl-15 pt-10 mt-5 hidden md:block">
                <h1 className="text-4xl font-extrabold">SUMMER SALE</h1>
                <p>Our favourite styles and colours are now up to 50% off for our Summer Sale.</p>
            </div>

            {/* Responsive.............. */}

            <div className="w-full h-[500px] md:hidden">
                <img src="/img/mainImg.jpg" alt="" className="w-full h-full object-cover" />
            </div>

            <div className="h-30 pl-15 pt-10 mt-5 md:hidden">
                <h1 className="text-4xl font-extrabold">SUMMER SALE</h1>
                <p>Our favourite styles and colours are now up to 50% off for our Summer Sale.</p>
            </div>


            {/* --------------------------------------------------------------------------- */}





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




            {/* --------------------------------------------------------------------------- */}


            

            {/* Factory...... */}

            <div className="w-full h-180 bg-[#dfd8ce] flex-row mt-30 hidden md:flex md:flex-row">
                <div className="w-full h-180 flex flex-col justify-center items-center">
                    <img src="/img/knitting.webp" alt="" className="h-120 w-90 object-cover" />
                    <div className="justify-start pl-8 mt-4">
                        <h1 className="font-bold">KNITTING MILL</h1>
                        <p className="text-[#655f5d]">Our parent company Roopa Knitting Mills has been manufacturing world class knit textiles for the last 30 years in Toronto, Canada. Our knowledge base and state of the art knitting machines allow us to create the highest quality fabrics for every product in our line.</p>
                    </div>
                </div>
                <div className="w-full h-180 flex flex-col justify-center items-center">
                    <img src="/img/dyeHouse.webp" alt="" className="h-120 w-90 object-cover" />
                    <div className="justify-start pl-8 mt-4">
                        <h1 className="font-bold">KNITTING MILL</h1>
                        <p className="text-[#655f5d]">Our parent company Roopa Knitting Mills has been manufacturing world class knit textiles for the last 30 years in Toronto, Canada. Our knowledge base and state of the art knitting machines allow us to create the highest quality fabrics for every product in our line.</p>
                    </div>
                </div>
                <div className="w-full h-180 flex flex-col justify-center items-center">
                    <img src="/img/sewing.webp" alt="" className="h-120 w-90 object-cover" />
                    <div className="justify-start pl-8 mt-4 mr-1">
                        <h1 className="font-bold">KNITTING MILL</h1>
                        <p className="text-[#655f5d]">Our parent company Roopa Knitting Mills has been manufacturing world class knit textiles for the last 30 years in Toronto, Canada. Our knowledge base and state of the art knitting machines allow us to create the highest quality fabrics for every product in our line.</p>
                    </div>
                </div>
            </div>


            {/* Responsive Factory...... */}

            <div className="w-full h-550 bg-[#dfd8ce] mt-10 flex flex-col md:hidden">
                <div className="w-full h-180 flex flex-col justify-center items-center">
                    <img src="/img/knitting.webp" alt="" className="h-120 w-90 object-cover" />
                    <div className=" justify-start pl-8 mt-4">
                        <h1 className="font-bold">KNITTING MILL</h1>
                        <p className="text-[#655f5d]">Our parent company Roopa Knitting Mills has been manufacturing world class knit textiles for the last 30 years in Toronto, Canada. Our knowledge base and state of the art knitting machines allow us to create the highest quality fabrics for every product in our line.</p>
                    </div>
                </div>
                <div className="w-full h-180 flex flex-col justify-center items-center">
                    <img src="/img/dyeHouse.webp" alt="" className="h-120 w-90 object-cover" />
                    <div className=" justify-start pl-8 mt-4">
                        <h1 className="font-bold">KNITTING MILL</h1>
                        <p className="text-[#655f5d]">Our parent company Roopa Knitting Mills has been manufacturing world class knit textiles for the last 30 years in Toronto, Canada. Our knowledge base and state of the art knitting machines allow us to create the highest quality fabrics for every product in our line.</p>
                    </div>
                </div>
                <div className="w-full h-180 flex flex-col justify-center items-center">
                    <img src="/img/sewing.webp" alt="" className="h-120 w-90 object-cover" />
                    <div className="justify-start pl-8 mt-4 mr-1">
                        <h1 className="font-bold">KNITTING MILL</h1>
                        <p className="text-[#655f5d]">Our parent company Roopa Knitting Mills has been manufacturing world class knit textiles for the last 30 years in Toronto, Canada. Our knowledge base and state of the art knitting machines allow us to create the highest quality fabrics for every product in our line.</p>
                    </div>
                </div>
            </div>

            {/* ------------------------------------------------------------------------------------ */}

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





            {/* ------------------------------------------------------------------------------------ */}



            {/* Sixth Section – Desktop */}
            <div className="flex bg-[#dfd8ce] w-full h-[400px] mt-15 hidden md:flex">
                {/* Left Side: Text & Input */}
                <div className="flex flex-col justify-center pl-10 w-1/2 h-full">
                    <h1 className="font-medium text-2xl">Subscribe to our <br /> newsletter</h1>
                    <input
                        type="search"
                        placeholder="Enter your email"
                        className="text-[#655f5d] border-0 border-b border-black focus:outline-none focus:border-b-2 focus:border-black w-[80%] mt-3"
                    />
                    <div className="flex mt-5">
                        <input type="radio" />
                        <p className="ml-2 text-[#655f5d]">I have read and accept the terms and conditions.</p>
                    </div>
                    <p className="text-[12px] mt-1 text-[#655f5d]">
                        By subscribing you agree with our Privacy Policy and provide consent
                        <br /> to receive updates from our company.
                    </p>
                </div>

                {/* Right Side: Image */}
                <div className="w-1/2 flex justify-center items-center">
                    <img src="/img/sixthSection.webp" alt="Newsletter Illustration" className="w-[600px] h-auto object-contain" />
                </div>
            </div>

            {/* Bottom Banner Image – Desktop */}
            <div className="hidden md:block">
                <img src="/img/Capture.PNG" alt="" className="h-[420px] w-full object-cover" />
            </div>

            {/* Sixth Section – Mobile */}
            <div className="flex flex-col bg-[#dfd8ce] w-full mt-15 md:hidden">
                {/* Top: Text & Input */}
                <div className="flex flex-col justify-center px-6 pt-6 w-full">
                    <h1 className="font-medium text-2xl">Subscribe to our <br /> newsletter</h1>
                    <input
                        type="search"
                        placeholder="Enter your email"
                        className="text-[#655f5d] border-0 border-b border-black focus:outline-none focus:border-b-2 focus:border-black w-full mt-3"
                    />
                    <div className="flex mt-5">
                        <input type="radio" />
                        <p className="ml-2 text-[#655f5d]">I have read and accept the terms and conditions.</p>
                    </div>
                    <p className="text-[12px] mt-1 text-[#655f5d]">
                        By subscribing you agree with our Privacy Policy and provide consent
                        <br /> to receive updates from our company.
                    </p>
                </div>

                {/* Bottom: Image */}
                <div className="w-full flex justify-center items-center mt-6">
                    <img src="/img/sixthSection.webp" alt="Newsletter Mobile" className="w-[450px] h-auto object-contain" />
                </div>
            </div>

            {/* Bottom Banner Image – Mobile */}
            <div className="md:hidden mt-4">
                <img src="/img/Capture.PNG" alt="" className="h-[420px] w-full object-cover" />
            </div>


        </>
    )
}

export default Home;



















{/* card section 
            <div className="hidden md:block">
                <div className="flex justify-between items-center h-20 pr-20 pl-20 mt-10">
                    <h1 className="text-3xl">New items_</h1>
                    <button className="border-2 rounded-[20px] h-10 w-25">View all</button>
                </div>

                <div className=" flex justify-center items-center">

                    <div className="w-70 h-100 flex flex-col justify-center items-center">
                        <div className="bg-[#d0d0d0] w-62 h-70">
                            <img src="/img/tshirt1.png" alt="" />
                        </div>
                        <div>
                            <h1 className="font-bold mt-4">1016 OVERSIZED BOXY T-SHIRT</h1>
                            <h2 className="text-[grey]">275 GSM JERSY</h2>
                            <h2 className="mt-1">$35 $32</h2>
                        </div>
                    </div>

                    <div className="w-70 h-100 flex flex-col justify-center items-center">
                        <div className="bg-[#d0d0d0] w-62 h-70">
                            <img src="/img/tshirt1.png" alt="" />
                        </div>
                        <div>
                            <h1 className="font-bold mt-4">1016 OVERSIZED BOXY T-SHIRT</h1>
                            <h2 className="text-[grey]">275 GSM JERSY</h2>
                            <h2 className="mt-1">$35 $32</h2>
                        </div>
                    </div>

                    <div className="w-70 h-100 flex flex-col justify-center items-center">
                        <div className="bg-[#d0d0d0] w-62 h-70">
                            <img src="/img/tshirt1.png" alt="" />
                        </div>
                        <div>
                            <h1 className="font-bold mt-4">1016 OVERSIZED BOXY T-SHIRT</h1>
                            <h2 className="text-[grey]">275 GSM JERSY</h2>
                            <h2 className="mt-1">$35 $32</h2>
                        </div>
                    </div>

                    <div className="w-70 h-100 flex flex-col justify-center items-center">
                        <div className="bg-[#d0d0d0] w-62 h-70">
                            <img src="/img/tshirt1.png" alt="" />
                        </div>
                        <div>
                            <h1 className="font-bold mt-4">1016 OVERSIZED BOXY T-SHIRT</h1>
                            <h2 className="text-[grey]">275 GSM JERSY</h2>
                            <h2 className="mt-1">$35 $32</h2>
                        </div>
                    </div>

                </div>
            </div> */}


            {/* Responsive card section  */}
            {/* <div className="md:hidden w-full">
                <div className="flex justify-between items-center h-20 pr-20 pl-20 mt-10">
                    <h1 className="text-3xl">New items_</h1>
                    <button className="border-2 rounded-[20px] h-10 w-25">View all</button>
                </div>

                <div className=" flex-col flex justify-center items-center">

                    <div className="w-70 h-100 flex flex-col justify-center items-center">
                        <div className="bg-[#d0d0d0] w-62 h-70">
                            <img src="/img/tshirt1.png" alt="" />
                        </div>
                        <div>
                            <h1 className="font-bold mt-4">1016 OVERSIZED BOXY T-SHIRT</h1>
                            <h2 className="text-[grey]">275 GSM JERSY</h2>
                            <h2 className="mt-1">$35 $32</h2>
                        </div>
                    </div>

                    <div className="w-70 h-100 flex flex-col justify-center items-center">
                        <div className="bg-[#d0d0d0] w-62 h-70">
                            <img src="/img/tshirt1.png" alt="" />
                        </div>
                        <div>
                            <h1 className="font-bold mt-4">1016 OVERSIZED BOXY T-SHIRT</h1>
                            <h2 className="text-[grey]">275 GSM JERSY</h2>
                            <h2 className="mt-1">$35 $32</h2>
                        </div>
                    </div>

                    <div className="w-70 h-100 flex flex-col justify-center items-center">
                        <div className="bg-[#d0d0d0] w-62 h-70">
                            <img src="/img/tshirt1.png" alt="" />
                        </div>
                        <div>
                            <h1 className="font-bold mt-4">1016 OVERSIZED BOXY T-SHIRT</h1>
                            <h2 className="text-[grey]">275 GSM JERSY</h2>
                            <h2 className="mt-1">$35 $32</h2>
                        </div>
                    </div>

                    <div className="w-70 h-100 flex flex-col justify-center items-center">
                        <div className="bg-[#d0d0d0] w-62 h-70">
                            <img src="/img/tshirt1.png" alt="" />
                        </div>
                        <div>
                            <h1 className="font-bold mt-4">1016 OVERSIZED BOXY T-SHIRT</h1>
                            <h2 className="text-[grey]">275 GSM JERSY</h2>
                            <h2 className="mt-1">$35 $32</h2>
                        </div>
                    </div>

                </div>
            </div>
 */}

 
            {/* card section-2  */}
            {/* <div className="hidden md:block">
                <div className="flex justify-between items-center h-20 pr-20 pl-20 mt-10">
                    <h1 className="text-3xl">New items_</h1>
                    <button className="border-2 rounded-[20px] h-10 w-25">View all</button>
                </div>

                <div className=" flex justify-center items-center">

                    <div className="w-70 h-100 flex flex-col justify-center items-center">
                        <div className="bg-[#d0d0d0] w-62 h-70">
                            <img src="/img/tshirt1.png" alt="" />
                        </div>
                        <div>
                            <h1 className="font-bold mt-4">1016 OVERSIZED BOXY T-SHIRT</h1>
                            <h2 className="text-[grey]">275 GSM JERSY</h2>
                            <h2 className="mt-1">$35 $32</h2>
                        </div>
                    </div>

                    <div className="w-70 h-100 flex flex-col justify-center items-center">
                        <div className="bg-[#d0d0d0] w-62 h-70">
                            <img src="/img/tshirt1.png" alt="" />
                        </div>
                        <div>
                            <h1 className="font-bold mt-4">1016 OVERSIZED BOXY T-SHIRT</h1>
                            <h2 className="text-[grey]">275 GSM JERSY</h2>
                            <h2 className="mt-1">$35 $32</h2>
                        </div>
                    </div>

                    <div className="w-70 h-100 flex flex-col justify-center items-center">
                        <div className="bg-[#d0d0d0] w-62 h-70">
                            <img src="/img/tshirt1.png" alt="" />
                        </div>
                        <div>
                            <h1 className="font-bold mt-4">1016 OVERSIZED BOXY T-SHIRT</h1>
                            <h2 className="text-[grey]">275 GSM JERSY</h2>
                            <h2 className="mt-1">$35 $32</h2>
                        </div>
                    </div>

                    <div className="w-70 h-100 flex flex-col justify-center items-center">
                        <div className="bg-[#d0d0d0] w-62 h-70">
                            <img src="/img/tshirt1.png" alt="" />
                        </div>
                        <div>
                            <h1 className="font-bold mt-4">1016 OVERSIZED BOXY T-SHIRT</h1>
                            <h2 className="text-[grey]">275 GSM JERSY</h2>
                            <h2 className="mt-1">$35 $32</h2>
                        </div>
                    </div>

                </div>
            </div> */}


            {/* Responsive card section-2 */}
            {/* <div className="md:hidden w-full">
                <div className="flex justify-between items-center h-20 pr-20 pl-20 mt-10">
                    <h1 className="text-3xl">New items_</h1>
                    <button className="border-2 rounded-[20px] h-10 w-25">View all</button>
                </div>

                <div className=" flex-col flex justify-center items-center">

                    <div className="w-70 h-100 flex flex-col justify-center items-center">
                        <div className="bg-[#d0d0d0] w-62 h-70">
                            <img src="/img/tshirt1.png" alt="" />
                        </div>
                        <div>
                            <h1 className="font-bold mt-4">1016 OVERSIZED BOXY T-SHIRT</h1>
                            <h2 className="text-[grey]">275 GSM JERSY</h2>
                            <h2 className="mt-1">$35 $32</h2>
                        </div>
                    </div>

                    <div className="w-70 h-100 flex flex-col justify-center items-center">
                        <div className="bg-[#d0d0d0] w-62 h-70">
                            <img src="/img/tshirt1.png" alt="" />
                        </div>
                        <div>
                            <h1 className="font-bold mt-4">1016 OVERSIZED BOXY T-SHIRT</h1>
                            <h2 className="text-[grey]">275 GSM JERSY</h2>
                            <h2 className="mt-1">$35 $32</h2>
                        </div>
                    </div>

                    <div className="w-70 h-100 flex flex-col justify-center items-center">
                        <div className="bg-[#d0d0d0] w-62 h-70">
                            <img src="/img/tshirt1.png" alt="" />
                        </div>
                        <div>
                            <h1 className="font-bold mt-4">1016 OVERSIZED BOXY T-SHIRT</h1>
                            <h2 className="text-[grey]">275 GSM JERSY</h2>
                            <h2 className="mt-1">$35 $32</h2>
                        </div>
                    </div>

                    <div className="w-70 h-100 flex flex-col justify-center items-center">
                        <div className="bg-[#d0d0d0] w-62 h-70">
                            <img src="/img/tshirt1.png" alt="" />
                        </div>
                        <div>
                            <h1 className="font-bold mt-4">1016 OVERSIZED BOXY T-SHIRT</h1>
                            <h2 className="text-[grey]">275 GSM JERSY</h2>
                            <h2 className="mt-1">$35 $32</h2>
                        </div>
                    </div>

                </div>
            </div> */}