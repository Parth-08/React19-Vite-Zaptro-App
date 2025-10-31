import axios from "axios";
import { createContext, useContext, useState } from "react";

export const DataContext = createContext(null);

export const DataProvider = ({children})=>{
    const [data,setData] = useState();


    // fetching All Products
    const fetchAllProducts = async ()=>{
        try {
            const res = await axios.get('https://fakestoreapi.com/products')
            console.log(res);
            const productData = res.data;
            setData(productData);
            
        } catch (error) {
            console.log(error);
            
        }
    }

     const getCategoryData =(category)=>{
        let resp = data.filter((item)=>item.category == category)
        return resp;
    } 

    const getUniqueCategory = (data,property)=>{
            let newVal = data?.map((curEle)=>{
                return curEle[property]
            })
            return newVal = ["ALL",...new Set(newVal)];
        }
    

    const categoryOnlyData = getUniqueCategory(data,"category");
  
    return <DataContext.Provider value={{data,setData,fetchAllProducts,categoryOnlyData,getCategoryData}}>
        {children}
    </DataContext.Provider>

}

export const getData = ()=>useContext(DataContext);