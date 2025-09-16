import React from 'react'
import './Exploremenu.css'
import { menu_list } from '../../assest/Menu list'

const Exploremenu = ({ category, setcategory }) => {  // Destructure props correctly
  return (
    <div className='exploremenu' id='exploremenu'>
        <h1>Explore Our Menu</h1>
        <p className='exploremenu-text'>"Explore our menu for fresh groceries, daily essentials, and more! Order now and get them delivered to your doorstep."</p>
        <div className="exploremenu-list">
            {menu_list.map((item, index) => {
                return (
                    <div onClick={() => setcategory(prev => prev === item.menu_name ? "All" : item.menu_name)} key={index} className='exploremenu-list-item'>
                      <img className={category === item.menu_name ? "active" : ""} src={item.menu_image} alt={item.menu_name} />
                      <p>{item.menu_name}</p>
                    </div> 
                )
            })}
        </div>
        <hr/>
    </div>
  )
}

export default Exploremenu
