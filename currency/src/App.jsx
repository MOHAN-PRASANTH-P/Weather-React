import { useEffect, useState } from 'react'
import reactLogo from './assets/react.svg'
import './App.css'
import axios from"axios";

import CurrencyImage from "./assets/Currency.jpeg"


function App() {
  
  const [amount,setAmount]=useState(0);
  const [fromamount,setFromamount]=useState("USD");
  const [toamount,setToamount]=useState("INR");
  const [result,setResult]=useState();
  const [ExchangeRate,setExchangeRate]=useState();

  const handleamount = (e) => {
      const value = parseFloat(e.target.value);
      setAmount(isNaN(value) ? 0 : value)
  }

  const handleFromAmount = (e) => {
    setFromamount(e.target.value);
  }

  const handleToAmount = (e) => {
    setToamount(e.target.value);
  }

  useEffect(() => {
    const getExchange = async() => {
      try {
        let url=`https://api.exchangerate-api.com/v4/latest/${fromamount}`
        const response=await axios.get(url)
        setExchangeRate(response.data.rates[toamount])
        // console.log(response);
      }
      catch(error) {
        console.log("Error found ",error)
      }
    }
    getExchange();
  },[fromamount,toamount])

  useEffect(() => {
    if(ExchangeRate!=null)
    {
      setResult(ExchangeRate*amount.toFixed(2));
    }
  },[amount,ExchangeRate]);

  let clear = (e) => {
    setAmount(0);
  }

  return (
    <>
      <div className='currency-converter'>
        <div className='Image'>
          <img src={CurrencyImage}/>
        </div>
        <div className='currency'>CURRENCY CONVERTER</div>
        <div className='Amount'>
          <label htmlFor='amount'>Amount : </label>
            <input type='number' id='amount' value={amount} onChange={handleamount}/>
        </div>
        <div className='fromCurrency'>
          <label>From Currency : </label>
          <select value={fromamount} onChange={handleFromAmount}>
            <option value="USD">USD - United States Dollar</option>
            <option value="EUR">EUR - Euro</option>
            <option value="GBP">GBP - British Pound Sterling</option>
            <option value="JPY">JPY - Japnese Yen</option>
            <option value="AUD">AUD - Australian Dollar</option>
            <option value="CAD">CAD - Canadian Dollar</option>
            <option value="CNY">CNY - Chinese Yaun</option>
            <option value="INR">INR - Indian Rupees</option>
            <option value="BRL">BRL - Brazilian Real</option>
            <option value="ZAR">ZAR - South African Rand</option>
          </select>
        </div>
        <div className='toCurrency'>
          <label>Converting Currency : </label>
          <select onChange={handleToAmount} value={toamount}>
            <option value="USD">USD - United States Dollar</option>
            <option value="EUR">EUR - Euro</option>
            <option value="GBP">GBP - British Pound Sterling</option>
            <option value="JPY">JPY - Japnese Yen</option>
            <option value="AUD">AUD - Australian Dollar</option>
            <option value="CAD">CAD - Canadian Dollar</option>
            <option value="CNY">CNY - Chinese Yaun</option>
            <option value="INR">INR - Indian Rupees</option>
            <option value="BRL">BRL - Brazilian Real</option>
            <option value="ZAR">ZAR - South African Rand</option>
          </select>
        </div>
        <div className='button'><button onClick={clear}>Clear</button></div>
        {amount!=null && <div className='output'>
          <p>Converted Result : {amount} {fromamount} is equal to {result} {toamount}</p>
        </div>}
      </div>
    </>
  )
}

export default App