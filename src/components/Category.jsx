import { useEffect } from 'react';
import { getData } from '../context/DataContext';
import { useNavigate } from 'react-router-dom';

const Category = () => {

    const {data} = getData();
    const navigate = useNavigate();
     
     const getUniqueCategory = (data,property)=>{
            let newVal = data?.map((curEle)=>{
                return curEle[property]
            })
            return newVal = [...new Set(newVal)];
        }
    

    const categoryOnlyData = getUniqueCategory(data,"category");

    return (
        <div className='bg-[#101829]'>
            <div className='max-w-7xl mx-auto flex flex-wrap gap-4 items-center justify-center md:justify-around py-7 px-4'>
                {
                    categoryOnlyData?.map((item,index)=>(
                        <div key={index}>
                            <button onClick={()=>navigate(`/category/${item}`)}  className='text-white uppercase bg-gradient-to-r from-red-500 to-purple-500 px-3 py-1 rounded-md cursor-pointer'>
                                {item}
                            </button>
                        </div>
                    ))
                }
            </div>

        </div>
    );
};

export default Category;