import { useState } from 'react'
import './App.css'

const FaqItem = ({questions,answers}) => {

  const [show,setShow] = useState(false)

  const toggleshow = () => {
    setShow(!show);
  }

  return (
    <div className={`faq-item-${show ? "active" : ""}`}>
    <div className="faq-item-header" onClick={toggleshow}>{questions}</div>
    <div className='faq-item-body'>
      <div className="faq-item-body-content">{answers}</div>
    </div>
  </div>
  )
}

const FaqAccordion = ({data}) => {
  return (
    <div className="faq-accordion">
      <h2>FAQs</h2>
      {data.map((item) => (
        <FaqItem key={item.id} questions={item.question} answers={item.answer}/>
      ))}
    </div>
  )
}

const data = [
  { id: 1, question: "What is React?", answer: "React is a front-end JavaScript library for building user interfaces or UI components." },
  { id: 2, question: "What are the benefits of React?", answer: "Some of the benefits of React are: it is fast, scalable, modular, easy to debug, and supports server-side rendering."},
  { id:13, question: "What are the main concepts of React?", answer: "Some of the main concepts of React are: components, props, state, hooks, lifecycle methods, and JSX."},
]

function App() {

  return (
    <>
    <div className='App'>
      <FaqAccordion data={data}/>
    </div>
    </>
  )
}

export default App
