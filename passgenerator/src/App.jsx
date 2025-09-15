import { useState } from 'react'
import './App.css'
import { PassWordGenerator } from './assets/PassWordGenerator'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
    <PassWordGenerator />  
    </>
  )
}

export default App