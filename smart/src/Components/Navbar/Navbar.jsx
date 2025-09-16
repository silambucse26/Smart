import React, { useContext, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import "./Navbar.css";
import { StoreContext } from '../../Context/Context';
import LocationSelector from '../Location/Location';


export const Navbar = ({setShowLogin}) => {
  const [menu, setMenu] = useState("home");
  const {getTotalCartAmount,token,setToken} = useContext(StoreContext);
  const navigate = useNavigate;

  const logout = () => {
    localStorage.removeItem("token");
    setToken("");  
    navigate("/"); 
  }

  return (
    <div className='navbar'>
      <Link to='/'><img src='download.png' alt='Company Logo' className='logo' /></Link>

      <ul className='navbar-menu'>
        <Link to='/' onClick={() => setMenu("home")} className={menu === "home" ? "active" : ""}>HOME</Link>
        <a href='#exploremenu' onClick={() => setMenu("menu")} className={menu === "menu" ? "active" : ""}>MENU</a>
        <a href='#app-download' onClick={() => setMenu("mobile-app")} className={menu === "mobile-app" ? "active" : ""}>MOBILE APP</a>
        <a href='#footer' onClick={() => setMenu("contact-us")} className={menu === "contact-us" ? "active" : ""}>CONTACT US</a>
      </ul>

      <div className="navbar-right">
        <img src='search-interface-symbol.png' alt='Home Icon' />
        <div className="navbar-search-icon">
               <LocationSelector/>
          <Link to='/cart'><img src="add-cart.png" alt="Shopping Cart" /></Link>
          <div className={getTotalCartAmount()===0?"":"dot"}></div>
        </div>
        {!token ? <button onClick={()=>setShowLogin(true)}>SIGN IN</button>
        :<div className='navbar-profile'>
            <img src="user.png" alt="" />
            <ul className="nav-profile">
              <li><img src="shopping-bag.png" alt="" /><p>Orders</p></li>
              <hr />
              <li onClick={logout}><img src="logout.png" alt="" /><p>Logout</p></li>
            </ul>
          </div>}
       
      </div>
    </div>
  );
};
