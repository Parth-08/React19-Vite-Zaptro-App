import React, { useEffect, useState } from 'react';
import { BrowserRouter,Routes,Route } from 'react-router-dom';
import Home from './pages/Home';
import Products from './pages/Products';
import Contacts from './pages/Contact';
import Abouts from './pages/Abouts';
import Cart from './pages/Cart';
import Navbar from './components/Navbar';
import axios from 'axios';
import Footer from './components/Footer';
import SingleProduct from './pages/SingleProduct';
import CategoryProduct from './pages/CategoryProduct';
import { useCart } from './context/CartContext';

const App = () => {

  let [location,setLocation] = useState();
  let [openDropDown,setOpenDropDown] = useState(false);
  let {cartItem,setCartItem} = useCart();

  const getLocation = async ()=>{
    navigator.geolocation.getCurrentPosition(async pos => {
      const {latitude,longitude} = pos.coords;
      
      let url = `https://nominatim.openstreetmap.org/reverse?lat=${latitude}&lon=${longitude}&format=json`;

      try {
        let location = await axios.get(url);
        let exactLocation = location.data.address;
        
        setLocation(exactLocation);
        setOpenDropDown(false);
      
      } catch (error) {
        console.log(error);
        
      }

    })
  }

  useEffect(()=>{
    getLocation();
  },[])

  //Load cart from local Storage on Initial render
  useEffect(()=>{
    const storeCart = localStorage.getItem('cartItem');
    console.log("TTyyyyyyT",storeCart);
    
    if(storeCart){
      setCartItem(JSON.parse(storeCart))
    }
  },[])

  //save cart to local storage whenever it changes
  useEffect(()=>{
    localStorage.setItem('cartItem',JSON.stringify(cartItem));
  },[cartItem])

  return (
    <BrowserRouter>
    <Navbar location={location} getLocation={getLocation} openDropDown={openDropDown} setOpenDropDown={setOpenDropDown} />
    <Routes>
      <Route path='/' element={<Home/>}></Route>
      <Route path='/products' element={<Products/>}></Route>
      <Route path='/products/:id' element={<SingleProduct/>}></Route>
      <Route path='/contacts' element={<Contacts/>}></Route>
      <Route path='/category/:category' element={<CategoryProduct/>}></Route>
      <Route path='/abouts' element={<Abouts/>}></Route>
      <Route path='/cart' element={<Cart location={location} getLocation={getLocation} />}></Route>
    </Routes>
    <Footer/>
    </BrowserRouter>
  );
};

export default App;