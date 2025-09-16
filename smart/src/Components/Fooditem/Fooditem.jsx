import React, { useContext} from 'react'
import './Fooditem.css'
import { StoreContext } from '../../Context/Context'

const Fooditem = ({ id, name, price, Description, image, }) => {

  const {cartItems,addToCart,removeFromCart,url} = useContext(StoreContext);

  return (
    <div className='food-item'>
      <div className="food-item-img-container">
        <img className="food-item-image" src={url+"/images/"+image} alt="" />

        {!cartItems[id]
          ? <img className="add" src='add (1).png' onClick={() => addToCart(id)} alt='' />
          :<div className='food-item-counter'>
                  <img onClick={() => removeFromCart(id)} src='round.png' alt=''/>
                  <p>{cartItems[id]}</p>
                  <img onClick={() => addToCart(id)} src="circle.png" alt="" />
                 </div>
        }
      </div>
      <div className="food-item-info">
        <div className='food-item-name-rating'>
          <p>{name}</p>
          <img src="star.jpg" alt="" />
        </div>
        <p className='food-item-desc'>{Description}</p>
        <p className="food-item-price">₹{price}</p>
      </div>
    </div>
  )
}

export default Fooditem ;