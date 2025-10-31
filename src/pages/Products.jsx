import React, { useEffect, useState } from "react";
import { getData } from "../context/DataContext";
import FilterSection from "../components/FilterSection";
import Loading from "../assets/Loading4.webm";
import ProductCard from "../components/ProductCard";
import Pagination from "../components/Pagination";
import Lottie from "lottie-react";
import notfound from '../assets/notfound.json'
import MobileFilter from "../components/MobileFilter";

const Products = () => {
  let { data, fetchAllProducts } = getData();
  let [search, setSearch] = useState("");
  let [category, setCategory] = useState("ALL");
  let [priceRange, setPriceRange] = useState([0, 500]);
  let [page, setPage] = useState(1);
  let [openFilter,setOpenFilter] = useState(false);

  useEffect(() => {
    fetchAllProducts();
    window.scrollTo(0,0);
  }, []);

  const handleCategoryChange = (e) => {
    setCategory(e.target.value);
    setPage(1)
    setOpenFilter(false)
  };

  const pageHandler = (selectedPage) => {
    setPage(selectedPage);
    window.scrollTo(0,0);
  };

  const filteredData = data?.filter(
    (item) =>
      item.title.toLowerCase().includes(search.toLowerCase()) &&
      (category === "ALL" || item.category === category) &&
      parseFloat(item.price) >= priceRange[0] &&
      parseFloat(item.price) <= priceRange[1]
  );

  const dynamicPage = Math.ceil(filteredData?.length / 8);

  const resetHandle = () => {
    setCategory("ALL");
    setPriceRange([0, 500]);
    setSearch("");
  };

  return (
    <div>
      <div className="max-w-6xl mx-auto px-4 mb-10 ">
        <MobileFilter openFilter={openFilter} setOpenFilter={setOpenFilter} search={search}
                setSearch={setSearch}
                category={category}
                priceRange={priceRange}
                setPriceRange={setPriceRange}
                handleCategoryChange={handleCategoryChange}
                resetHandle={resetHandle}/>

        {data?.length > 0 ? (
          <div>
            <div className="flex gap-8">
              <FilterSection
                search={search}
                setSearch={setSearch}
                category={category}
                priceRange={priceRange}
                setPriceRange={setPriceRange}
                handleCategoryChange={handleCategoryChange}
                resetHandle={resetHandle}
              />
              {filteredData?.length > 0 ? (
                <div className="flex flex-col justify-center items-center">
                  <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-2 md:gap-7 mt-10 h-max">
                    {filteredData
                      ?.slice(page * 8 - 8, page * 8)
                      .map((product, index) => {
                        return <ProductCard key={index} product={product} />;
                      })}
                  </div>
                  <Pagination
                    pageHandler={pageHandler}
                    page={page}
                    dynamicPage={dynamicPage}
                  />
                </div>
              ) : (
                <div className="flex justify-center items-center md:h-[600px] md:w-[900px] mt-10">
                  <Lottie animationData={notfound} classID="w-[500px]"/>
                </div>
              )}
            </div>
          </div>
        ) : (
          <div className="flex items-center justify-center h-[400px]">
            <video muted autoPlay loop>
              <source src={Loading} type="video/webm" />
            </video>
          </div>
        )}
      </div>
    </div>
  );
};

export default Products;
<div>Products</div>;
