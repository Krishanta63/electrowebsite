import React, { use, useContext, useEffect } from 'react'
import { DataContext } from '../context/DataContext';

const Category = () => {
    const {data, fetchAllProducts} = useContext(DataContext)
     

    const unqueCategories = [...new Set(data?.map(item => item.category))];
    const categoryOnlyData = unqueCategories.map(category => {
        return data?.find(item => item.category === category)
    });

    useEffect(() => {
        fetchAllProducts()
    }, [])
  return (
    <>
    <div className='bg-[#101829]'>
        <div className='max-w-7xl mx-auto flex gap-4 items-center justify-around py-7 px-4'>
            {categoryOnlyData?.map((item, index) => (
                <div key={index} className='flex flex-col items-center gap-3 hover:scale-105 duration-300 cursor-pointer'>
                    {/* <div className='w-24 h-24 bg-white rounded-full flex items-center justify-center p-4 shadow-lg'>
                        <img src={item.image} alt={item.category} className='w-full h-full object-contain'/>
                    </div> */}
                    <button className='text-white cursor-pointer bg-gradient-to-r from-red-500 to-pink-500 text-center capitalize px-3 py-1 rounded-md '>{item.category}</button>
                </div>
            ))}
        </div>
    </div>

    </>
  )
}

export default Category