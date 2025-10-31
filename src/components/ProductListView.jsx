import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';

const ProductListView = ({product}) => {
    const navigate = useNavigate();
    const {addToCart} = useCart();
    return (
        <div className='space-y-4 mt-2 rounded-md'>
            <div className='bg-gray-100 flex gap-7 items-center p-2 rounded-md'>
                <img src={product.image} alt={product.title} className='md:h-60 md:w-60 h-25 w-25 rounded-md cursor-pointer bg-white p-2' onClick={()=>navigate(`/products/${product.id}`)}/>
                <div className='space-x-2'>
                    <h1 className='font-bold md:text-xl text-lg line-clamp-3 hover:text-red-300 md:w-full w-[220px]'>{product.title}</h1>
                    <p className='font-semibold flex item-center md:text-lg text-sm'><span className='md:text-4xl text-3xl'>${product.price}</span>({4}% off)</p>
                    <p className='text-sm'>FREE Delivery on Fri or fastest delivery Tomorrow. </p>
                    <button onClick={()=>addToCart(product)} className='bg-red-500 rounded-md px-3 py-1 mt-5 text-white'>Add to Cart</button>
                </div>
            </div>
        </div>
    );
};

export default ProductListView;