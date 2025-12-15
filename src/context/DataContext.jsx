import { createContext, use, useContext, useState } from "react";
import axios from "axios";

export const DataContext = createContext(null);

export const DataProvider = ({ children }) => {
  const [data, setData] = useState([]);

  const fetchAllProducts = async () => {
    try {
      const response = await axios.get("https://fakestoreapi.com/products/");
      console.log(response);
      const productsData = response.data;
      setData(productsData);
    } catch (error) {
      console.error("Error fetching products:", error);
    }
  };

  
  
  // const unqueCategories = [...new Set(data?.map((item) => item.category))];
  // const categoryOnlyData = [...new Set(data.map(item => item.category))];
  // const categoryOnlyData = unqueCategories.map((category) => {
  //   return data?.find((item) => item.category === category);
  // });

  // const brandsOnlyData = unqueCategories.map((brand) => {
  //   return data?.find((item) => item.category === brand);
  // });

   const unqueCategories = (data, property) =>{
        let newVal = data?.map((curElem) =>{
            return curElem[property]
        })
        newVal = ["All",...new Set(newVal)]
        return newVal
      }

      const categoryOnlyData = unqueCategories(data, "category")
      const brandsOnlyData = unqueCategories(data, "brand")
  return (
    <DataContext.Provider value={{ data, setData, fetchAllProducts, categoryOnlyData, brandsOnlyData }}>
      {children}
    </DataContext.Provider>
  );
};

// export const getData = () => {
//   useContext(DataContext);
// };


export const getData = () => {
  return useContext(DataContext);
};