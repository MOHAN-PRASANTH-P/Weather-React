import { useState } from 'react'
import './App.css'

import BMIImage from "./assets/Image.jpg"

function App() {

  const [height,setHeight]=useState();
  const [weight,setWeight]=useState();
  const [bmi,setBmi]=useState(null);
  const [status,setStatus]=useState("");
  const [errormessage,setErrormessage]=useState("");

  const handleheight = (e) => {
    setHeight(e.target.value);
  }

  const handleweight = (e) => {
    setWeight(e.target.value);
  }

  const calculatebmi = () => {
    const isValidheight=/^\d+$/.test(height);
    const isValidweight=/^\d+$/.test(weight);
    if(isValidheight && isValidweight){
      let HeightInMeters=height/100;
      let bmi=(weight)/(HeightInMeters*HeightInMeters);
      setBmi(bmi.toFixed(2));
      if(bmi<16)
      {
        setStatus("Severe Thinness");
      }
      else if(bmi>=16 && bmi<=17)
      {
        setStatus("Moderate Thinness");
      }
      else if(bmi>17 && bmi<=18.5)
      {
        setStatus("Mild Thinness");
      }
      else if(bmi>18.5 && bmi<=25)
      {
        setStatus("Normal");
      }
      else if(bmi>25 && bmi<=30)
      {
        setStatus("Overweight");
      }
      else if(bmi>30 && bmi<=35)
      {
        setStatus("Obese Class I");
      }
      else if(bmi>35 && bmi<=40)
      {
        setStatus("Obese Class II");
      }
      else if(bmi>=41)
      {
        setStatus("Obese Class III");
      }
      setErrormessage("")
    }
    else {
      setBmi(null);
      setStatus("");
      setErrormessage("Please Enter a Valid information for BMI Calculation");
    }
  }

  const cleardata = () => {
    setHeight("");
    setWeight("");
    setBmi(null);
  }

  return (
    <>
      <div className='bmi-calculator'>
        <div className='picture'>
          <img src={BMIImage} rel='Picture'/>
        </div>
        <div className='data'>
          <h1>BMI Calculator</h1>
        {errormessage!==null && (<p className='error'>{errormessage}</p>)}
          <div className='input-container'> 
            <label htmlFor='Height'>Height (cm) : </label>
            <input type='text' id='height' value={height} onChange={handleheight} maxLength="6"></input>
          </div>
          <div className='input-container'>
            <label htmlFor='Weight'>Weight (kg) : </label>
            <input type='text' maxLength="3" id='weight' value={weight} onChange={handleweight}></input>
          </div>
          <div className='buttons'>
            <div className='calculatebmibutton' onClick={calculatebmi}><button>Calculate BMI</button></div>
            <div className='clearbutton'><button onClick={cleardata}>Clear</button></div>
          </div>
          {bmi!==null && (<div className='output'>
            <p className='BMIoutput'>Your BMI is : {bmi} kg/m²</p>
            <p className='Statusoutput'>Status : {status}</p>
          </div>) }
        </div>
      </div>
    </>
  )
}

export default App