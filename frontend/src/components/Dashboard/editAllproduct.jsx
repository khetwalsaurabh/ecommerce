// import axios from "axios";
// import React from "react";
// import { useEffect } from "react";
// import { useState } from "react";
// import { useParams } from "react-router-dom";


// const EditAllproduct = () => {

//     const { id } = useParams()

//     const [formData, setFormData] = useState({
//         name: "",
//         material: "",
//         price: "",
//         originalPrice: "",
//         description: "",
//         image1: null,
//         image2: null,
//         image3: null,
//         image4: null,
//         image5: null,
//         image6: null
//     });

//     const handleChange = (e) => {
//         setFormData({ ...formData, [e.target.name]: e.target.value });
//     };

//     const handleImage = (e) => {
//         const { name, files } = e.target;
//         const file = files[0];
//         setFormData((prev) => ({ ...prev, [name]: file }));
//     };

//     const apiUrl = import.meta.env.VITE_API_URL || 'http://localhost:3000';

//     const getdata = async (e) => {
//         try {
//             const response = await axios.get(`${apiUrl}/api/getproductforedit/${id}`);
//             setFormData(response.data);
//         } catch (err) {
//             console.log(err);
//         }
//     };

//     useEffect(() => {
//         getdata();
//     }, []);

//    // Edit api
//    const EditUser = async (e) => {
//     e.preventDefault();

//     const form = new FormData();
//     for (let key in formData) {
//         // Don't append empty image fields
//         if (
//             formData[key] &&
//             (typeof formData[key] === "string" || formData[key] instanceof File)
//         ) {
//             form.append(key, formData[key]);
//         }
//     }

//     try {
//         const response = await axios.put(
//             `${apiUrl}/api/editAllproduct/${id}`,
//             form,
//             {
//                 headers: {
//                     "Content-Type": "multipart/form-data",
//                 },
//             }
//         );
//         alert("Product is edited");
//     } catch (err) {
//         console.error(err.response?.data || err);
//         alert("Internal Error");
//     }
// };


//     return (
//         <div className="min-h-screen flex items-center justify-center bg-gray-100 p-4">
//             <form className="bg-white p-6 rounded-xl shadow-lg w-full max-w-2xl">
//                 <h2 className="text-2xl font-semibold text-center mb-6">Add All New Product</h2>

//                 <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
//                     {/* Name */}
//                     <div>
//                         <label className="block text-sm font-medium text-gray-700">Product Name</label>
//                         <input type="text" name="name" value={formData.name} onChange={handleChange}
//                             className="mt-1 w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
//                         />
//                     </div>

//                     {/* Material */}
//                     <div>
//                         <label className="block text-sm font-medium text-gray-700">Material</label>
//                         <input type="text" name="material" value={formData.material} onChange={handleChange}
//                             className="mt-1 w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
//                         />
//                     </div>

//                     {/* Price */}
//                     <div>
//                         <label className="block text-sm font-medium text-gray-700">Price</label>
//                         <input type="text" name="price" value={formData.price} onChange={handleChange}
//                             className="mt-1 w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
//                         />
//                     </div>

//                     {/* Original Price */}
//                     <div>
//                         <label className="block text-sm font-medium text-gray-700">Original Price</label>
//                         <input type="text" name="originalPrice" value={formData.originalPrice} onChange={handleChange}
//                             className="mt-1 w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
//                         />
//                     </div>

//                     {/* Image Uploads */}
//                     {[1, 2, 3, 4, 5, 6].map((num) => (
//                         <div key={num}>
//                             <label className="block text-sm font-medium text-gray-700">{`Image ${num}`}</label>
//                             <input
//                                 type="file"
//                                 name={`image${num}`}
//                                 accept="image/*"
//                                 onChange={handleImage}
//                                 className="mt-1 w-full border border-gray-300 rounded-md px-3 py-2 bg-white file:mr-2 file:py-1 file:px-3 file:border file:border-gray-300 file:rounded file:bg-gray-50"
//                             />
//                         </div>
//                     ))}

//                 </div>

//                 {/* desciption */}

//                 <div>
//                     <label className="block text-sm font-medium text-gray-700">Product Description</label>
//                     <textarea
//                         name="description"
//                         value={formData.description}
//                         onChange={handleChange}
//                         rows={5} // optional: controls height
//                         className="mt-1 w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none"
//                         placeholder="Enter a detailed product description..."
//                     ></textarea>
//                 </div>


//                 <div className="mt-6 text-center">
//                     <button
//                         type="submit"
//                         className="bg-blue-600 text-white px-6 py-2 rounded-md hover:bg-blue-700 transition duration-200"
//                         onClick={EditUser}
//                     >
//                         Submit
//                     </button>
//                 </div>
//             </form>
//         </div>
//     );

// }

// export default EditAllproduct;


import axios from "axios";
import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

const EditAllproduct = () => {
  const { id } = useParams();

  const [formData, setFormData] = useState({
    name: "",
    material: "",
    price: "",
    originalPrice: "",
    description: "",
    image1: null,
    image2: null,
    image3: null,
    image4: null,
    image5: null,
    image6: null,
  });

  const [previews, setPreviews] = useState({}); // for image previews

  const apiUrl = import.meta.env.VITE_API_URL || "http://localhost:3000";

  // Fetch existing product
  const getdata = async () => {
    try {
      const res = await axios.get(`${apiUrl}/api/getproductforedit/${id}`);
      setFormData(res.data);

      // preview URLs for existing images
      const previewData = {};
      for (let i = 1; i <= 6; i++) {
        if (res.data[`image${i}`]) {
          previewData[`image${i}`] = `${apiUrl}/uploads/${res.data[`image${i}`]}`;
        }
      }
      setPreviews(previewData);
    } catch (err) {
      console.log(err);
    }
  };

  useEffect(() => {
    getdata();
  }, []);

  // handle input
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // handle image input
  const handleImage = (e) => {
    const { name, files } = e.target;
    const file = files[0];
    setFormData((prev) => ({ ...prev, [name]: file }));

    // show preview
    if (file) {
      setPreviews((prev) => ({ ...prev, [name]: URL.createObjectURL(file) }));
    }
  };

  // Edit/Submit
  const EditUser = async (e) => {
    e.preventDefault();
    const form = new FormData();

    for (let key in formData) {
      if (
        formData[key] &&
        (typeof formData[key] === "string" || formData[key] instanceof File)
      ) {
        form.append(key, formData[key]);
      }
    }

    try {
      await axios.put(`${apiUrl}/api/editAllproduct/${id}`, form, {
        headers: { "Content-Type": "multipart/form-data" },
      });
      alert("Product is edited");
    } catch (err) {
      console.error(err.response?.data || err);
      alert("Error editing product");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 p-4">
      <form className="bg-white p-6 rounded-xl shadow-lg w-full max-w-2xl">
        <h2 className="text-2xl font-semibold text-center mb-6">
          Edit Product
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* Fields */}
          {["name", "material", "price", "originalPrice"].map((field) => (
            <div key={field}>
              <label className="block text-sm font-medium text-gray-700 capitalize">
                {field}
              </label>
              <input
                type="text"
                name={field}
                value={formData[field]}
                onChange={handleChange}
                className="mt-1 w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
          ))}

          {/* Image Uploads */}
          {[1, 2, 3, 4, 5, 6].map((num) => (
            <div key={num}>
              <label className="block text-sm font-medium text-gray-700">
                Image {num}
              </label>
              <input
                type="file"
                name={`image${num}`}
                accept="image/*"
                onChange={handleImage}
                className="mt-1 w-full border border-gray-300 rounded-md px-3 py-2 bg-white file:mr-2 file:py-1 file:px-3 file:border file:border-gray-300 file:rounded file:bg-gray-50"
              />
              {previews[`image${num}`] && (
                <img
                  src={previews[`image${num}`]}
                  alt={`Preview ${num}`}
                  className="mt-2 h-24 object-cover rounded"
                />
              )}
            </div>
          ))}
        </div>

        {/* Description */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mt-4">
            Product Description
          </label>
          <textarea
            name="description"
            value={formData.description}
            onChange={handleChange}
            rows={5}
            className="mt-1 w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none"
            placeholder="Enter a detailed product description..."
          ></textarea>
        </div>

        <div className="mt-6 text-center">
          <button
            type="submit"
            className="bg-blue-600 text-white px-6 py-2 rounded-md hover:bg-blue-700 transition duration-200"
            onClick={EditUser}
          >
            Submit
          </button>
        </div>
      </form>
    </div>
  );
};

export default EditAllproduct;
