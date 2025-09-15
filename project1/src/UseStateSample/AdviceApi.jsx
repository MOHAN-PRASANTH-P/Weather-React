import { useEffect, useState } from "react"
import './AdviceApi.css'
export const AdviceApi = () => {
    const [advice,setAdvice] = useState("Click the button to get Advice")
    const [count,setCount] =useState(0)
   
    async function getAdvice() {
        const res = await fetch("https://api.adviceslip.com/advice");
        const data = await res.json()
        setAdvice(data.slip.advice)
        setCount((c) => 1+c)
    }
   useEffect(function() {
    getAdvice();
   },[])
  return (
    <div className="API">
        <h3>{advice}</h3>
        <button onClick={getAdvice}>Get Advice</button>
        {/* <p>You have read <b>{count}</b> advices Today!.</p> */}
        <Counter count={count} />
    </div>
  )
}

function Counter(props)
  {
    return(
      <p>You have read <b>{props.count}</b> advices Today!.</p>
    )
  }