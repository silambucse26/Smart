import React from 'react'
import Navbar from './Components/Navbar/Navbar'
import Slidebar from './Components/Slidebar/Slidebar'
import {Route, Routes} from 'react-router-dom'
import List from './Pages/List/List'
import Order from './Pages/Order/Order'
import Add from './Pages/Add/Add'
import { ToastContainer, toast } from 'react-toastify';

const App = ({url}) => {


  return (
    <div>
      <ToastContainer/>
      <Navbar/>
      <hr />
      <div className="app-contet">
        <Slidebar/>
        <Routes>
          <Route path='/add' element={<Add  const url = {url}/>}/>
          <Route path='/list' element={<List url = {url}/>}/>
          <Route path='/order' element={<Order url = {url}/>}/>
        </Routes>
      </div>
    </div>
  )
}

export default App