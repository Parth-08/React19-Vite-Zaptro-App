import React from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { getData } from '../context/DataContext';
import { ChevronLeft } from 'lucide-react';
import ProductListView from '../components/ProductListView';

const CategoryProduct = () => {
    const param = useParams();
    const navigate = useNavigate()
    const {getCategoryData} = getData();
    window.scrollTo(0,0)
    return (
        <div className='max-w-6xl mx-auto mt-10 mb-10 px-4'>
                <button onClick={()=>navigate('/')} className='bg-gray-800 mt-5 flex text-white px-3 py-1 rounded-md cursor-pointer gap-1 items-center'><ChevronLeft/>Back</button>
                {
                  getCategoryData(param.category).map((product,index)=>{
                    return <ProductListView key={index} product={product}/>
                  })
                }
          
        </div>
    );
};

export default CategoryProduct;