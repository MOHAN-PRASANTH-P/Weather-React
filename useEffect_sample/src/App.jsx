import { useState, useEffect} from 'react'
import './App.css'

function App() {  

  const [count,setCount]=useState(0)
  const [time,setTime]=useState(0)

  // const decrease = () => {
  //   setCount(count-1)
  // }

  const increase = () => {
    setCount(count+1)
  }

  useEffect( () => {
    const random = Math.floor(Math.random()*1000)
    const timer = setInterval(() => {
      console.log(`${random} - re Render`);
    },1000)

    return () => {clearInterval(timer)}
  })

  return (
    <>
    <h1>Count {count}</h1>
    <h1>Time {time}</h1>
    <button onClick={() => {setCount(count-1)}}>-</button><button onClick={increase}>+</button><button>T</button>
    </>
  )
}

export default App
  