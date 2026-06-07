import axios from "axios";
import React, { useEffect, useState } from "react";
import { useDispatch } from "react-redux";
import { addToCart } from "./redux/cartSlice";
import { useParams } from "react-router-dom";


const ProductDetail = () => {
  const dispatch = useDispatch();
  const { id } = useParams();

  const [product, setProduct] = useState(null);
  const [selectedImage, setSelectedImage] = useState(null); // 👈 new state
  const apiUrl = import.meta.env.VITE_API_URL || "http://localhost:3000";

  const getProduct = async () => {
    try {
      const response = await axios.get(`${apiUrl}/api/productDetails/${id}`);
      setProduct(response.data);
      setSelectedImage(response.data.image1); // 👈 default main image
    } catch (err) {
      console.log(err);
    }
  };

  useEffect(() => {
    getProduct();
  }, []);

  if (!product)
    return <div className="text-center mt-20 text-xl">Loading...</div>;

  return (
    <div className="max-w-7xl mx-auto px-6 py-12">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
        {/* Left: Image Section */}
        <div className="w-full">
          {/* Main Image */}
          <div className="w-full h-[450px] bg-gray-100 flex justify-center items-center overflow-hidden rounded-xl">
            <img
              src={`${apiUrl}/${selectedImage.replace(/\\/g, "/")}`} // 👈 uses selectedImage
              alt={product.name}
              className="h-full object-contain"
            />
          </div>

          {/* Thumbnail section */}
          <div className="flex gap-4 mt-4">
            {[product.image1, product.image3, product.image4, product.image5, product.image6].map(
              (img, index) =>
                img ? (
                  <div
                    key={index}
                    onClick={() => setSelectedImage(img)} // 👈 click to change main image
                    className={`w-20 h-20 rounded overflow-hidden bg-gray-100 flex items-center justify-center cursor-pointer border-2 ${
                      selectedImage === img ? "border-black" : "border-transparent"
                    }`}
                  >
                    <img
                      src={`${apiUrl}/${img.replace(/\\/g, "/")}`}
                      alt="thumb"
                      className="h-full object-contain"
                    />
                  </div>
                ) : null
            )}
          </div>
        </div>

        {/* Right: Product Info */}
        <div className="flex flex-col justify-center">
          <h1 className="text-3xl font-bold mb-2">{product.name}</h1>
          <p className="text-gray-600 text-sm mb-4">{product.material}</p>

          <div className="flex items-center gap-3 mb-6">
            <span className="text-2xl font-semibold text-black">
              ₹{product.price}
            </span>
            <span className="text-xl line-through text-red-500">
              ₹{product.originalPrice}
            </span>
          </div>

          <p className="text-gray-700 mb-6">
            Lorem ipsum dolor sit amet, consectetur adipisicing elit. Deleniti
            eius harum placeat. (You can replace this with real description
            later.)
          </p>

          <button
            onClick={() => {
              console.log("🛒 Adding to Cart:", product);
              dispatch(addToCart(product));
            }}
            className="bg-black text-white py-3 px-6 rounded-full hover:bg-gray-800 transition"
          >
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;
