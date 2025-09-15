import React, { useState,useContext } from 'react'
import { Product } from './Product';
import "./Home.css"
import data from "../assets/product.json";
import { cartContext } from '../App';

export const Home = () => {

  const [product,setProduct] = useState(data);

  return (
    <div className='Products'>
      {product.map((product) => (
        <div key={product.id}>
          <Product key={product.id} product={product}/>
        </div>
      ))}
    </div>
  )
}