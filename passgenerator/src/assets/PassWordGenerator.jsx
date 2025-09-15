import React, { useState } from 'react'

export const PassWordGenerator = () => {

  const [count,setCount] = useState();

  const [includeuppercase,setIncludeuppercase] = useState(false);
  const [includelowercase,setIncludelowercase] = useState(false);
  const [includenumber,setIncludenumber] = useState(false);
  const [includespecial,setIncludespecial] = useState(false);

  const [password,setPassword] = useState("");

  const handleCount = (e) => {
    setCount(parseInt(e.target.value));
  }

  const generatePass = () => {
    let thepass = "";
    if(includeuppercase) 
      thepass+="ABCDEFGHIJKLMNOPQRSTUVWXYZ";
    if(includelowercase)
      thepass+="abcdefghijklmnopqrstuvwxyz";
    if(includenumber)
      thepass+="1234567890"
    if(includespecial)
      thepass+="!@#$%^&*-=+?"

    let genpassword = "";
    for(let i=0;i<count;i++)
    {
      const randompass = Math.floor(Math.random()*thepass.length)
      genpassword+=thepass[randompass];
    }
    setPassword(genpassword);
  }

  const handlecopy = () => {
    navigator.clipboard.writeText(password);
    alert("copied to clipboard");
  }

  return (
    <>
    <div className='PassWord-Generator'>
      <h2>Strong Password Generator</h2>
        <div className='length'>
          <label htmlFor='length'>Password Length :</label>
          <input type="number" id="length" value={count} onChange={handleCount} />
        </div>
        <div className='CheckBox'>
          <input type="checkbox" id="upper" checked={includeuppercase} onChange={(e) => setIncludeuppercase(e.target.checked)}/>
          <label htmlFor='upper'>Include Uppercase</label>
        </div>
        <div className='CheckBox'>
          <input type="checkbox" id="lower" checked={includelowercase} onChange={(e) => setIncludelowercase(e.target.checked)}/>
          <label htmlFor='lower'>Include Lowercase</label>
        </div>
        <div className='CheckBox'>
          <input type="checkbox" id="number" checked={includenumber} onChange={(e) => setIncludenumber(e.target.checked)}/>
          <label htmlFor='number'>Include Number</label>
        </div>
        <div className='CheckBox'>
          <input type="checkbox" id="special" checked={includespecial} onChange={(e) => setIncludespecial(e.target.checked)}/>
          <label htmlFor='special'>Include Specialcase</label>
        </div>
        <div className='button'><button onClick={generatePass}>Generate Password</button></div>
        <div className='Password'>
          <input type="text" readOnly  value={password}/>
          <button className='copybutton' onClick={handlecopy}>Copy</button>
        </div>
    </div>
    </>
  )
}