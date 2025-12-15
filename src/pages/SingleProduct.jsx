import axios from 'axios';
import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { IoCartOutline } from 'react-icons/io5';
import Path from '../components/Path';

const SingleProduct = ({ addToCart }) => {
  const { id } = useParams();
  const [singleProduct, setSingleProduct] = useState(null);
  const [quantity, setQuantity] = useState(1);

  // Fetch product
  const getSingleProduct = async () => {
    try {
      const res = await axios.get(`https://fakestoreapi.com/products/${id}`);
      setSingleProduct(res.data);
      console.log(res.data);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    getSingleProduct();
  }, [id]);

  if (!singleProduct) {
    return (
      <div className="flex items-center justify-center h-screen text-gray-700 text-xl">
        Loading......
      </div>
    );
  }

  // Optional discount handling (if discount exists)
  const discount = singleProduct.discount || 0;
  const originalPrice = discount
    ? Math.round(singleProduct.price + (singleProduct.price * discount) / 100)
    : null;

  return (
    <div className="px-4 pb-4 md:px-0">
        <Path title={singleProduct.title}/>
      <div className="max-w-6xl mx-auto md:p-6 grid grid-cols-1 md:grid-cols-2 gap-10">
        
        {/* Product Image */}
        <div className="w-[300px]">
          <img
            src={singleProduct.image}
            alt={singleProduct.title}
            className="rounded-2xl w-full object-cover"
          />
        </div>

        {/* Product Details */}
        <div className="flex flex-col gap-6 items-start">
          <h1 className="md:text-3xl text-xl font-bold text-gray-800 text-left line-clamp-2">{singleProduct.title}</h1>
          <div className="text-gray-700">
            {singleProduct.category?.toUpperCase()} {singleProduct.brand ? `/ ${singleProduct.brand.toUpperCase()}` : ''}
          </div>

          {/* Price */}
          <p className="text-xl text-red-500 font-bold">
            ${singleProduct.price}{' '}
            {originalPrice && <span className="line-through text-gray-700">${originalPrice}</span>}{' '}
            {discount ? (
              <span className="bg-red-500 text-white px-4 py-2 rounded-full">{discount}% discount</span>
            ) : null}
          </p>

          {/* Description */}
          <p className="text-gray-600">{singleProduct.description}</p>

          {/* Quantity */}
          <div className="flex items-center gap-4">
            <label className="text-sm font-medium text-gray-700">Quantity:</label>
            <input
              type="number"
              min={1}
              value={quantity}
              onChange={(e) => setQuantity(Number(e.target.value))}
              className="w-20 border border-gray-300 rounded-lg px-3 py-1 focus:outline-none focus:ring-2 focus:ring-red-500"
            />
          </div>

          {/* Add to Cart Button */}
          <div className="flex gap-4 mt-4">
            <button
              onClick={() => addToCart({ ...singleProduct, quantity })}
              className="px-6 flex gap-2 py-2 text-lg bg-red-500 text-white rounded-md hover:bg-red-600 transition-all"
            >
              <IoCartOutline className="w-6 h-6" /> Add to Cart
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SingleProduct;
