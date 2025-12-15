import React, { useEffect, useState } from "react";
import MobleFilter from "../components/MobleFilter";
import Pagination from "../components/Pagination";
import { getData } from "../context/DataContext";
import FilterSection from "../components/FilterSection";
import ProductCard from "../components/ProductCard";

const Products = () => {
  const { data, fetchAllProducts } = getData();
  const [search, setSearch] = useState("");
  const [brand, setBrand] = useState("All");
  const [category, setCategory] = useState("All");
  const [priceRange, setPriceRange] = useState([0, 5000]);
  const [pages, setPages] = useState(1);
  const [openFilter, setOpenFilter] = useState(false);

  useEffect(() => {
    fetchAllProducts();
  }, []);

  const brandChangeHandler = (e) => {
    setBrand(e.target.value);
    setPages(1);
    setOpenFilter(false);
  };

  const categoryChangeHandler = (e) => {
    setCategory(e.target.value);
    setPages(1);
    setOpenFilter(false);
  };

  const filterData = data?.filter((item) => {
   return(
     item.title.toLowerCase().includes(search.toLowerCase()) &&
      (brand === "All" || item.category === brand) &&
      (category === "All" || item.category === category) &&
      item.price >= priceRange[0] &&
      item.price <= priceRange[1]
   )
  });


  const dynamicPage = Math.ceil(filterData?.length / 8);

  const pageHandler = (pageNumber) => {
    setPages(pageNumber);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <>
      <div className="max-w-6xl mx-auto px-4 mb-12">
        <MobleFilter
          openFilter={openFilter}
          setOpenFilter={setOpenFilter}
          search={search}
          setSearch={setSearch}
          brand={brand}
          setBrand={setBrand}
          category={category}
          setCategory={setCategory}
          priceRange={priceRange}
          setPriceRange={setPriceRange}
          pages={pages}
          setPages={setPages}
          categoryChangeHandler={categoryChangeHandler}
          brandChangeHandler={brandChangeHandler}
        />
        {data?.length > 0 ? (
          <>
            <div className="flex gap-8">
              <FilterSection
                search={search}
                setSearch={setSearch}
                brand={brand}
                setBrand={setBrand}
                priceRange={priceRange}
                setPriceRange={setPriceRange}
                category={category}
                setCategory={setCategory}
                categoryChangeHandler={categoryChangeHandler}
                brandChangeHandler={brandChangeHandler}
              />
              {filterData?.length > 0 ? (
                <div className="flex flex-col justify-center items-center">
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-2 md:gap-7 mt-10">
                    {filterData
                      ?.slice(pages * 8 - 8, pages * 8)
                      .map((product, index) => {
                        return <ProductCard key={index} product={product} />;
                      })}
                  </div>
                  <Pagination
                    pageHandler={pageHandler}
                    pages={pages}
                    dynamicPage={dynamicPage}
                  />
                </div>
              ) : (
                <div className="flex justify-center items-center md:h-[600px] md:w-[900px] mt-10">
                  {/* <Lottie animationData={notfound} classID="w-[500px]" /> */}
                </div>
              )}
            </div>
          </>
        ) : (
          <>
            <div className="flex items-center justify-center h-[400px]">
              {/* <video muted autoPlay loop>
                <source src={Loading} type="video/webm" />
              </video> */}

              <h1>Loading.......</h1>
            </div>
          </>
        )}
      </div>
    </>
  );
};

export default Products;


