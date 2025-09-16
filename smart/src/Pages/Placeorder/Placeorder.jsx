import React, { useContext } from 'react'
import { StoreContext } from '../../Context/Context'
import './Placeorder.css'

const Placeorder = () => {
  const { getTotalCartAmount } = useContext(StoreContext)

  return (
    <form className='place-order'>
      <div className="place-order-left">
        <p className='tittle'>Delivery Information</p>
        <div className='multi-feild'>
          <input type="text" placeholder='First name' />
          <input type="text" placeholder='Last name' />
        </div>
        <input type="email" placeholder='Email Address' />
        <input type="text" placeholder='Street' />
        <input type="text" placeholder='Phone number' />
        <div className='multi-feild'>
            <input type="text" placeholder='Zip code' />
            <input type="text" placeholder='Country' />
            </div>
        <div className='multi-feild'>
          <input type="text" placeholder='City' />
          <input type="text" placeholder='State' />
            <select>
              <option value="" disabled selected>Enter Supermarket</option>
              <option value="walmart">Walmart Supermarket</option>
              <option value="target">Target Supermarket</option>
              <option value="costco">Costco Supermarket</option>
              <option value="kroger">Kroger Supermarket</option>
              <option value="aldi">Aldi Supermarket</option>
            </select>
          


        </div>
      </div>




      <div className="place-order-right">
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
          <button >PROCEED TO PAYMENT</button>
          <div>
          </div>
        </div>
      </div>

    </form>
  )
}

export default Placeorder