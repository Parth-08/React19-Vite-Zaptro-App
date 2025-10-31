import React, { useContext, useEffect } from "react";
import {getData} from "../context/DataContext";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import Slider from "react-slick";
import {  AiOutlineArrowLeft, AiOutlineArrowRight } from "react-icons/ai";
import Category from "./Category";

const Carousel = () => {
  const { data, fetchAllProducts } = getData();

  useEffect(() => {
    fetchAllProducts();
  }, []);

  const SamplePrevArrow = (props)=>{
    const {className,style,onClick} = props;

    return (
      <div onClick={onClick} className={`arrow ${className}`} style={{zIndex:3}}>
        <AiOutlineArrowLeft className="arrows" style={{...style,display:'block', borderRadius:"50px", background:"#f53347", color:"white", position:"absolute", 
          padding:"2px", left:"50px" }} onMouseOver={"this.style.backgroundColor:#555"}/>
      </div>
    )

  }

  const SampleNextArrow = (props)=>{
    const {className,style,onClick} = props;

    return (
      <div onClick={onClick} className={`arrow ${className}`} >
        <AiOutlineArrowRight className="arrows" style={{...style,display:'block', borderRadius:"50px", background:"#f53347", color:"white", position:"absolute", 
          padding:"2px", right:"50px" }}/>
      </div>
    )

  }

  var settings = {
    dots: false,
    autoplay: true,
    autoplayspeed:2000,
    infinite: true,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
    pauseOnHover:false,
    nextArrow:<SampleNextArrow to="next"/>,
    prevArrow:<SamplePrevArrow to="prev"/>,
  };

  return (
    <>
      <Slider {...settings}>
        {
          data?.slice(0,7)?.map((item,index)=>{
            return <div key={index} className="bg-linear-to-r from-[#0f0c29] via-[#302b63] to-[#24243e] -z-10">
              <div className="flex flex-col md:flex-row gap-10 justify-center h-[600px] item-center px-4 py-25 my-20 md:my-0">
                <div className="md:space-y-6 space-y-3">
                <h3 className="text-red-500 font-semibold font-sans text-sm">Powering Your World With The Best In Electronics</h3>
                <h1 className="md:text-4xl text-xl font-bold uppercase md:line-clamp-3 line-clamp-2 w-[500px] text-white">{item.title}</h1>
                <p className="md:w-[500px] line-clamp-3 text-gray-400 pr-7">{item.description}</p>
                <button className="bg-linear-to-r from-red-500 to-purple-500 text-white px-3 py-2 rounded-md mt-2 cursor-pointer">Shop Now</button>
                </div>
                <div>
                  <img src={item.image} alt={item.title} className="bg-white rounded-full w-[300px] hover:scale-105 transaction-all shadow-2xl shadow-red-400 p-7"/>
                </div>

              </div>
            </div>
          })
        }
      </Slider>
      <Category/>
    </>
  );
};

export default Carousel;
