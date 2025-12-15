import React, { useContext, useEffect } from 'react'
import { DataContext } from '../context/DataContext'
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import Slider from "react-slick";
import Category from './Category';

const Carousel = () => {
    const {data, fetchAllProducts} = useContext(DataContext)
    console.log(data);

    useEffect(() => {
        fetchAllProducts()
    }, [])

      var settings = {
    dots: true,
    infinite: true,
    autoplay: true,
    autoplaySpeed: 2000,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
  };
    
  return (
    <>
       <Slider {...settings}>
        {data?.slice(0,5).map((item, index) => (
            <div key={index} className="bg-linear-to-r from-black to-gray-900 rounded-lg shadow-lg mx-4">
                <div className='flex gap-10 justify-center h-[600px] items-center px-4'>
                    <div className='space-y-6'>
                        <h3 className='text-red-500 font-semibold font-sans text-sm'>Lorem ipsum dolor sit amet.</h3>
                        <h1 className='text-4xl font-bold uppercase line-clamp-3 text-white md:w-[500px] '>
                            {item.title}
                        </h1>
                        <p className='md:w-[500px] line-clamp-3 text-gray-400 pr-7'>{item.description}</p>
                        <button className='bg-red-600 px-6 py-2 rounded-md text-white font-medium hover:bg-red-700 duration-300'>Shop Now</button>
                    </div>
                    <div>
                        <img src={item.image} alt={item.title}  className='rounded-full w-[350px] hover:scale-105 transition-all shadow-2xl shadow-red-400'/>
                    </div>
                </div>
            </div>
        ))}

    </Slider>
    <Category />

    </>
  )
}

export default Carousel