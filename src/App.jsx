import { useEffect, useState } from 'react'
import axios from "axios";
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Navbar from './components/Navbar'
import { Route, Routes } from 'react-router-dom'
import Home from './pages/Home'
import Products from './pages/Products'
import About from './pages/About'
import Contact from './pages/Contact'
import Cart from './pages/Cart'
import Footer from './components/Footer';
import SingleProduct from './pages/SingleProduct';

function App() {
  const [location, setlocation] = useState()
  const [openDropdown, setopenDropdown] = useState(false)
  const getlocation = async() => {
    navigator.geolocation.getCurrentPosition( async pos => {
      const { latitude, longitude } = pos.coords;
      // console.log("lat", latitude);
      // console.log("lon", longitude);
      const url = `https://nominatim.openstreetmap.org/reverse?lat=${latitude}&lon=${longitude}&format=json`
      try {
        const location = await axios.get(url);
          const exactLocation = location.data.address;
          setlocation(exactLocation)
          setopenDropdown(false);
          // console.log(exactLocation);
    } catch (error) {
        console.log("error", error);
      }
    })
  }

  useEffect(() => {
    getlocation()
  }, [])
  

  return (
    <>
      <Navbar location={location} setlocation={setlocation} setopenDropdown={setopenDropdown} openDropdown={openDropdown}  getlocation={getlocation}/>  

      <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/products' element={<Products />} />
        <Route path='/products/:id' element={<SingleProduct />} />
        <Route path='/about' element={<About />} />
        <Route path='/contact' element={<Contact/>} />
        <Route path='/cart' element={<Cart />} />
      </Routes>
      <Footer />  
    </>
  )
}

export default App
