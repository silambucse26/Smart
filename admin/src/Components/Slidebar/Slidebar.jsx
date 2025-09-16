import React from 'react'
import './Slidebar.css'
import { NavLink } from 'react-router-dom'

const Slidebar = () => {
  return (
    <div className='sidebar'>
      <div className="sidebar-options">
          <NavLink to="/add" className="sidebar-option">
            <img src="circle.png" alt="" />
            <p>Add Items</p>
          </NavLink>
          <NavLink to="list" className="sidebar-option">
            <img src="booking.png" alt="" />
            <p>List Items</p>
          </NavLink>
          <NavLink to="/order" className="sidebar-option">
            <img src="booking.png" alt="" />
            <p>Orders</p>
          </NavLink>
      </div>

    </div>
  )
}

export default Slidebar