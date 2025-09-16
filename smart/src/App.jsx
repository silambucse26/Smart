import { useState } from 'react'

import './App.css'
import { Navbar } from './Components/Navbar/Navbar'
import { Route, Routes ,} from 'react-router-dom'
import Home from './Pages/Home/Home'
import Cart from './Pages/Cart/Cart'
import Placeorder from './Pages/Placeorder/Placeorder'
import Footer from './Components/Footer/Footer'
import Login from './Components/Login/Login'
import ProductDeliveryCheck from './Components/Productdeliverycheck/Productdeliverycheck'




function App() {
  const [showLogin, setShowLogin] = useState(false)


  return (
    <>
    {showLogin?<Login setShowLogin={setShowLogin}/>:<></>}
      <div className='app'>
       <Navbar setShowLogin={setShowLogin} />
       <Routes>
          <Route path='/' element={<Home/>}/>
          <Route path='/Cart' element={<Cart/>} />
          <Route path='/order' element={<Placeorder/>} />
          <Route path='/check-delivery' element={<ProductDeliveryCheck />} />
       </Routes>
      </div>
      <Footer/>
      
    </>
  )
}

export default App

