import React from 'react'
import "./ViewCart.css";
import { Product } from './Product';
import { useState } from 'react';
import { useEffect,useContext } from 'react';
import { createContext } from 'react';
import { cartContext } from '../App';

export const ViewCart = () => {

  const [total,setTotal] = useState();
  const {cart} = useContext(cartContext);

  useEffect(() => {
    setTotal(cart.reduce((acc,curr) => (acc + parseInt(curr.amt)),0))
  },cart)

  return (
    <>
    <h1 className='heading-h1'>Cart Products</h1>
    <div className="Cart-Container">
        {
          cart.map((product) => (
            <div className="cart-products" key={Product.id}>
              <div className="img">
                 <img src={product.pic} alt='Image'/>
              </div>
              <div className="details">
                 <h3>Item Name : {product.name}</h3>
                 <p>Price Rs.₹ {product.amt}</p>
              </div>
              {/* <button className='rmvbtn' onClick={removeProduct}>Remove from Cart</button> */}
            </div>
          ))
        }
        <h2 className='amount-h2'>Total Amount : Rs.₹{total}</h2>
    </div>
    </>
  )
}