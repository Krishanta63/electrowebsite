import React from "react";
import { Link } from "react-router-dom";

const About = () => {
  return (
    <div className="min-h-screen bg-gray-100 py-10 px-4 sm:px-6 lg:px-20">
      <div className="max-w-5xl mx-auto bg-white rounded-2xl shadow-lg p-8 space-y-8">
        {/* Page Title */}
        <h1 className="text-4xl font-bold text-center">About Electromandu</h1>

      
        <p className="text-gray-700 text-lg">
          Welcome to <span className="font-semibold text-red-600">Electromandu</span>, your ultimate destination for everything you need — from stylish clothing and trendy jewelry to the latest electronics. We bring you a carefully curated collection of products to suit every lifestyle, taste, and occasion.
        </p>

      
        <div className="space-y-6">
          <h2 className="text-2xl font-semibold text-red-600">Our Mission</h2>
          <p className="text-gray-700 text-base">
            At Electromandu, our mission is to make shopping seamless, fun, and accessible to everyone. Whether you are looking for fashion, accessories, or gadgets, we aim to provide high-quality products, competitive prices, and excellent service that keeps you coming back.
          </p>
        </div>

     
        <div className="space-y-6">
          <h2 className="text-2xl font-semibold text-red-600">Why Choose Electromandu?</h2>
          <ul className=" pl-6 text-gray-700 space-y-2 list-none">
            <li>Wide range of products: clothing, jewelry, and electronics</li>
            <li>Premium quality products from trusted brands</li>
            <li>Fast, reliable, and secure shipping</li>
            <li>Excellent customer support, ready to assist</li>
            <li>Easy returns and hassle-free shopping experience</li>
          </ul>
        </div>

  
        <div className="space-y-6">
          <h2 className="text-2xl font-semibold text-red-600">Our Vision</h2>
          <p className="text-gray-700 text-base">
            We envision a world where everyone can find the perfect product, whether it's fashion, accessories, or technology, in one place. Electromandu is committed to innovation, quality, and a shopping experience that makes life easier, stylish, and more enjoyable.
          </p>
        </div>

  
        <div className="text-center mt-10">
          <h3 className="text-xl font-semibold text-red-600 mb-2">Start Your Shopping Journey</h3>
          <p className="text-gray-700 mb-4">
            Explore our extensive collection of clothing, jewelry, and electronics. Whatever your style or needs, Electromandu has something perfect for you.
          </p>
          <Link to={'/products'}>
            <button className="bg-red-600 text-white px-6 py-2 rounded-xl hover:bg-red-700 transition duration-300">
              Browse Products
            </button>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default About;
