import React, { useContext } from 'react'
import './Cart.css'
import { StoreContext } from '../../Context/Context'
import { useNavigate } from 'react-router-dom'

const Cart = () => {
  const { cartItems, food_list, removeFromCart,getTotalCartAmount,url } = useContext(StoreContext)

  const navigate = useNavigate();
  return (
    <div className='cart' id='cart'>
      <div className="cart-items">
        <div className="cart-item-tittle">
          <p>Items</p>
          <p>Tittle</p>
          <p>Price</p>
          <p>Quantity</p>
          <p>Total</p>
          <p>Remove</p>
        </div>
        <br />
        <hr />
        {food_list.map((item, index) => {
  if (cartItems[item._id] > 0) {
    return (
      <div key={item._id}>  {/* Unique key added */}
        <div className="cart-item-tittle-cart">
          <img src={url+"/images/"+item.image} alt="" />
          <p>{item.name}</p>
          <p>₹{item.price}</p>
          <p>{cartItems[item._id]}</p>
          <p>₹{item.price * cartItems[item._id]}</p>
          <p onClick={() => removeFromCart(item._id)} className='cross'>X</p>
        </div>
        <hr />
      </div>
    )
  }
})}

      </div>
      <div className="cart-bottom">
        <div className="cart-total">
          <h2>Cart Totals</h2>
           <div className="cart-total-detail">
            <p>Subtotal</p>
            <p>₹ {getTotalCartAmount()}</p>
          </div>
          <div className="cart-total-detail">
            <p>Deliveryfees</p>
            <p>₹ {getTotalCartAmount()===0?0:2}</p>
          </div>
          <hr />
          <div className="cart-total-detail">
            <b>Total</b>
            <b>₹ {getTotalCartAmount()===0?0:getTotalCartAmount()+2}</b>
          </div>
          <button onClick={()=>navigate('/order')}>PROCEED TO CHECKOUT</button>
          <div>
          </div>
        </div>

        <div className="cart-promocode">
          <div>
            <p>If you have a promo code,Enter it here</p>
            <div className="cart-promocode-input">
              <input type="text" placeholder='Enter your promocode' />
              <button>
                Submit
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Cart