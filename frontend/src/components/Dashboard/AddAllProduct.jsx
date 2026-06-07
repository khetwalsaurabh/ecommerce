// import axios from "axios";
// import React from "react";
// import { useState } from "react";


// const AddAllproducts = () => {

//     const [formData, setFormData] = useState({
//             name: "",
//             material: "",
//             price: "",
//             originalPrice: "",
//             description: "",
//             image1: null,
//             image2: null,
//             image3: null,
//             image4: null,
//             image5: null,
//             image6: null
//         });
    
//         const handleChange = (e) => {
//             setFormData({ ...formData, [e.target.name]: e.target.value });
//         };
    
//         const handleImage = (e) => {
//             const { name, files } = e.target;
//             const file = files[0];
//             setFormData((prev) => ({ ...prev, [name]: file }));
//         };
    
//         const apiUrl = import.meta.env.VITE_API_URL || 'http://localhost:3000';
    
//         const handleSubmit = async (e) => {
//             e.preventDefault();
//             try {
//                 const data = new FormData();
//                 data.append("name", formData.name);
//                 data.append("material", formData.material);
//                 data.append("price", formData.price);
//                 data.append("originalPrice", formData.originalPrice);
//                 data.append("description", formData.description);
//                 data.append("image1", formData.image1);
//                 data.append("image2", formData.image2);
//                 data.append("image3", formData.image3);
//                 data.append("image4", formData.image4);
//                 data.append("image5", formData.image5);
//                 data.append("image6", formData.image6);
    
//                 await axios.post(`${apiUrl}/api/createAllProduct`, data, {
//                     headers: {
//                         "Content-Type": "multipart/form-data"
//                     }
//                 });
    
//                 alert("New Product created successfully");
//             } catch (err) {
//                 console.log(err);
//                 alert("Product creation failed");
//             }
//         };
    
//         return (
//             <div className="min-h-screen flex items-center justify-center bg-gray-100 p-4">
//                 <form onSubmit={handleSubmit} className="bg-white p-6 rounded-xl shadow-lg w-full max-w-2xl">
//                     <h2 className="text-2xl font-semibold text-center mb-6">Add All New Product</h2>
    
//                     <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
//                         {/* Name */}
//                         <div>
//                             <label className="block text-sm font-medium text-gray-700">Product Name</label>
//                             <input type="text" name="name" value={formData.name} onChange={handleChange}
//                                 className="mt-1 w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
//                             />
//                         </div>
    
//                         {/* Material */}
//                         <div>
//                             <label className="block text-sm font-medium text-gray-700">Material</label>
//                             <input type="text" name="material" value={formData.material} onChange={handleChange}
//                                 className="mt-1 w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
//                             />
//                         </div>
    
//                         {/* Price */}
//                         <div>
//                             <label className="block text-sm font-medium text-gray-700">Price</label>
//                             <input type="text" name="price" value={formData.price} onChange={handleChange}
//                                 className="mt-1 w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
//                             />
//                         </div>
    
//                         {/* Original Price */}
//                         <div>
//                             <label className="block text-sm font-medium text-gray-700">Original Price</label>
//                             <input type="text" name="originalPrice" value={formData.originalPrice} onChange={handleChange}
//                                 className="mt-1 w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
//                             />
//                         </div>
    
//                         {/* Image Uploads */}
//                         {[1, 2, 3, 4, 5, 6].map((num) => (
//                             <div key={num}>
//                                 <label className="block text-sm font-medium text-gray-700">{`Image ${num}`}</label>
//                                 <input
//                                     type="file"
//                                     name={`image${num}`}
//                                     accept="image/*"
//                                     onChange={handleImage}
//                                     className="mt-1 w-full border border-gray-300 rounded-md px-3 py-2 bg-white file:mr-2 file:py-1 file:px-3 file:border file:border-gray-300 file:rounded file:bg-gray-50"
//                                 />
//                             </div>
//                         ))}
    
//                     </div>
    
//                     {/* desciption */}
    
//                     <div>
//                         <label className="block text-sm font-medium text-gray-700">Product Description</label>
//                         <textarea
//                             name="description"
//                             value={formData.description}
//                             onChange={handleChange}
//                             rows={5} // optional: controls height
//                             className="mt-1 w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none"
//                             placeholder="Enter a detailed product description..."
//                         ></textarea>
//                     </div>
    
    
//                     <div className="mt-6 text-center">
//                         <button
//                             type="submit"
//                             className="bg-blue-600 text-white px-6 py-2 rounded-md hover:bg-blue-700 transition duration-200"
//                         >
//                             Submit
//                         </button>
//                     </div>
//                 </form>
//             </div>
//         );

// }

// export default AddAllproducts;


import axios from "axios";
import React, { useState } from "react";

const AddAllproducts = () => {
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

  const [imagePreviews, setImagePreviews] = useState({
    image1: null,
    image2: null,
    image3: null,
    image4: null,
    image5: null,
    image6: null,
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleImage = (e) => {
    const { name, files } = e.target;
    const file = files[0];
    if (file) {
      setFormData((prev) => ({ ...prev, [name]: file }));
      const previewUrl = URL.createObjectURL(file);
      setImagePreviews((prev) => ({ ...prev, [name]: previewUrl }));
    }
  };

  const apiUrl = import.meta.env.VITE_API_URL || "http://localhost:3000";

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const data = new FormData();
      data.append("name", formData.name);
      data.append("material", formData.material);
      data.append("price", formData.price);
      data.append("originalPrice", formData.originalPrice);
      data.append("description", formData.description);
      data.append("image1", formData.image1);
      data.append("image2", formData.image2);
      data.append("image3", formData.image3);
      data.append("image4", formData.image4);
      data.append("image5", formData.image5);
      data.append("image6", formData.image6);

      await axios.post(`${apiUrl}/api/createAllProduct`, data, {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      });

      alert("New Product created successfully");
    } catch (err) {
      console.log(err);
      alert("Product creation failed");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 p-4">
      <form
        onSubmit={handleSubmit}
        className="bg-white p-6 rounded-xl shadow-lg w-full max-w-2xl"
      >
        <h2 className="text-2xl font-semibold text-center mb-6">
          Add All New Product
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* Input Fields */}
          {[
            { label: "Product Name", name: "name" },
            { label: "Material", name: "material" },
            { label: "Price", name: "price" },
            { label: "Original Price", name: "originalPrice" },
          ].map((field) => (
            <div key={field.name}>
              <label className="block text-sm font-medium text-gray-700">
                {field.label}
              </label>
              <input
                type="text"
                name={field.name}
                value={formData[field.name]}
                onChange={handleChange}
                className="mt-1 w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
          ))}

          {/* Image Uploads + Previews */}
          {[1, 2, 3, 4, 5, 6].map((num) => (
            <div key={num}>
              <label className="block text-sm font-medium text-gray-700">{`Image ${num}`}</label>
              <input
                type="file"
                name={`image${num}`}
                accept="image/*"
                onChange={handleImage}
                className="mt-1 w-full border border-gray-300 rounded-md px-3 py-2 bg-white file:mr-2 file:py-1 file:px-3 file:border file:border-gray-300 file:rounded file:bg-gray-50"
              />
              {/* ✅ Preview */}
              {imagePreviews[`image${num}`] && (
                <img
                  src={imagePreviews[`image${num}`]}
                  alt={`Preview ${num}`}
                  className="mt-2 w-28 h-28 object-cover rounded border"
                />
              )}
            </div>
          ))}
        </div>

        {/* Description */}
        <div className="mt-4">
          <label className="block text-sm font-medium text-gray-700">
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
          >
            Submit
          </button>
        </div>
      </form>
    </div>
  );
};

export default AddAllproducts;
