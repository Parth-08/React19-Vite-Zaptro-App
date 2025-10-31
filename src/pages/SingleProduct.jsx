import axios from "axios";
import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import Loading from "../assets/Loading4.webm";
import Breadcrums from "../components/Breadcrums";
import { IoCartSharp } from "react-icons/io5";
import { useCart } from "../context/CartContext";
import { toast } from "react-toastify";


const SingleProduct = () => {
  const params = useParams();
  let [singleProduct, setSingleProduct] = useState();
  const {cartItem,addToCart} = useCart();



  const getSingleProduct = async () => {
    try {
      let url = `https://fakestoreapi.com/products/${params.id}`;
      let resp = await axios.get(url);
      let data = resp.data;
      setSingleProduct(data);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    getSingleProduct();
  }, []);

  const originalPrice = Math.round(
    singleProduct?.price + (singleProduct?.price * 4) / 100
  );

    const updateQuentity=(cartItem,val)=>{
        if(cartItem){
          cartItem['quantity'] = val
        }        
        toast.success("Product quantity updated...")
  }

  return (
    <div>
      {singleProduct ? (
        <div className="px-4 pb-4 md:px-0">
          <Breadcrums title={singleProduct.title} />
          <div className="max-w-6xl mx-auto md:p-6 grid grid-cols-1 md:grid-cols-2 gap-10">
            {/* product Image */}
            <div className="w-full">
              <img
                src={singleProduct.image}
                alt={singleProduct.title}
                className="rounded-2xl w-full object-cover"
              />
            </div>
            {/* product details */}
            <div className="flex flex-col gap-6">
              <h1 className="md:text-3xl text-xl font-bold text-gray-800">
                {singleProduct.title}
              </h1>
              <div className="text-gray-700">
                {singleProduct?.category.toUpperCase()}
              </div>
              <p className="text-xl text-red-500 font-bold">
                ${singleProduct.price}{" "}
                <span className="line-through text-gray-700">${originalPrice}</span>{" "}
                <span className="bg-red-500 text-white px-4 py-2 rounded-full">4% Discount
                </span>
              </p>
              <p className="text-gray-600">{singleProduct.description}</p>
              {/* quantity selector */}
              <div className="flex items-center gap-4">
                <label htmlFor="" className="text-sm font-medium text-gray-700">Quantity:</label>
                <input onClick={(e)=>updateQuentity(singleProduct,Number(e.target.value))} disabled={cartItem.find((item)=>item.id == singleProduct.id)} type="number" min={1} defaultValue={1} className="w-20 border-gray-300 rounded-lg px-3 py-1 focus:outline-noe focus-ring-2 focus:ring-red-500"/>
              </div>
              <div className="flex gap-4 mt-4">
                <button disabled={cartItem.find((item)=>item.id == singleProduct.id)} onClick={()=>addToCart(singleProduct)} className = {cartItem.find((item)=>item.id == singleProduct.id) ? "px-6 flex gap-2 py-2 text-lg bg-red-300 text-white rounded-md" : "px-6 flex gap-2 py-2 text-lg bg-red-500 text-white rounded-md"}><IoCartSharp className="w-6 h-6"/>Add to Cart</button>
              </div>
            </div>
          </div>
        </div>
      ) : (
        <div className="flex items-center justify-center h-screen">
          <video muted autoPlay loop>
            <source src={Loading} type="video/webm" />
          </video>
        </div>
      )}
    </div>
  );
};

export default SingleProduct;
