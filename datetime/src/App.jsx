import { useEffect, useState } from 'react'
import './App.css'

function App() {

  const [time,setTime]=useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => {
      setTime(new Date)
    },1000)
  },[])

  const formatHour = ((hour) => {
    return hour === 0 ? 12 : hour>12 ? hour-12 : hour
  })

  const formatzero = ((num) => {
    return num<10 ? `0${num}` : num;
  })

  const formatDate = ((date) => {
    const options = {weekday : "long" , month : "long" , day : "numeric" , year : "numeric"};
    return date.toLocaleDateString(undefined,options);
  })

  return (
    <>
    <div className='Body'>
      <div className='interior'>
        <div className='heading'><h1>Digital Clock</h1></div>
        <div className='time'><h1>{formatzero(formatHour(time.getHours()))}:{formatzero(time.getMinutes())}:{formatzero(time.getSeconds())}
        {time.getHours()<12 ? " AM" : " PM"}</h1></div>
        <div className='month'><h2>{formatDate(time)}</h2></div>
      </div>
    </div>
    </>
  )
}

export default App