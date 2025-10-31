import React from 'react';
import { FaFilter } from 'react-icons/fa6';
import { getData } from '../context/DataContext';

const MobileFilter = ({openFilter,setOpenFilter, search,setSearch,category,priceRange,setPriceRange,handleCategoryChange,resetHandle}) => {
    
    const {categoryOnlyData} = getData();
    return (
        <>
         <div className='bg-gray-100 flex justify-between items-center md:hidden px-4 p-2 mt-3'>
            <h1 className='text-xl font-semibold'>Filters</h1>
            <FaFilter onClick={()=>setOpenFilter(!openFilter)} className='text-gray-800'/>
        </div>
        {
            openFilter ? <div className='bg-gray-100 p-2 md:hidden'>
            <input type='text' onChange={(e)=>setSearch(e.target.value)} value={search} placeholder='Search...' className='bg-white p-2 rounded-md border-gray-400 border-2'/>
             <h1 className='mt-5 font-semibold text-xl'>Category</h1>
           <div className='flex flex-col gap-2 mt-3'>
            {
                categoryOnlyData?.map((item,index)=>{
                    return <div key={index} className='flex gap-2'>
                        <input type='checkbox' name={item} checked={category==item} value={item} onChange={handleCategoryChange}/>
                        <button className='cursor-pointer uppercase'>{item}</button>
                    </div>
                })
            }
           </div>
           {/* Brand Only Data */}
             <h1 className='mt-5 font-semibold text-xl mb-3'>Brand</h1>
            <select name="" id="" className='bg-white w-full border-gray-200 border-2 rounded-md'>
                {
                     categoryOnlyData?.map((item,index)=>{
                        return <option className='' key={index} value={item}>{item.toUpperCase()}</option>
                     })
                }
            </select>
             {/* Price range */}
             <h1 className='mt-5 font-semibold text-xl mb-3'>Price Range</h1>
             <div className='flex flex-col gap-2'>
               <label htmlFor="">Price Range : ${priceRange[0]} - ${priceRange[1]}</label>
                <input className="transition-all w-[200px]"  type="range" name="" id="" min="0" max="500" value={priceRange[1]} onChange={(e)=>setPriceRange([priceRange[0],Number(e.target.value)])} />
             </div>
             <button onClick={()=>{resetHandle();setOpenFilter(false)}} className='bg-red-500 rounded-md px-3 py-1 mt-5 cursor-pointer text-white'>Reset Filter</button>
            </div>:null
        }
        </>
       
    );
};

export default MobileFilter;