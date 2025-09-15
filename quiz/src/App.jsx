import { useEffect, useState } from 'react'
import './App.css'
import questionsdata from "./questions.json";

function App() {

  const [currentQuestion,setCurrentQuestion] = useState(0);
  const [score,setScore] = useState(0);
  const [showScore,setShowScore]  =useState(false);
  const [timer,setTimer] =useState(10);
  // const [startQuiz,setStartQuiz] = useState(false);

  const handleAnswer = (answer) => {
    if(answer === questionsdata[currentQuestion].correctOption)
    {
      setScore((prevMark) => prevMark + 1);
    }

    if(currentQuestion < questionsdata.length - 1)
    {
      setCurrentQuestion((prevQuestion) => prevQuestion + 1);
      setTimer(10);
    }

    else
    {
      setShowScore(true);
    }
  };

  const handleRestart = () => {
    setCurrentQuestion(0);
    setScore(0);
    setShowScore(0);
    setTimer(10);
    setStartQuiz(false)
  }

  useEffect(() => {
    let interval;
    if(timer>0 && !showScore)
    {
      interval = setInterval(() => {
        setTimer((prevTimer) => prevTimer - 1)
      },1000)
    }

    else {
      clearInterval(interval);
      setShowScore(true);
    }
    return () => clearInterval(interval);
  }, [timer , showScore]);

  // const startbutton = () => {
  //   setStartQuiz(true);
  // }

  return (
    <>
    <div className='Quiz-App'>
      {showScore ? ( 
        <div className='score-section'>
      <h2>Your Score {score}/{questionsdata.length}</h2>
      <button onClick={handleRestart}>Restart</button>
    </div>) : (
      <div className='Question-section'>
      <h1>Question {currentQuestion + 1}</h1>
      <p>{questionsdata[currentQuestion].question}</p>
      <div className='options'>
        {
          questionsdata[currentQuestion].options.map((option,index) => 
          (
            <button key={index} onClick={()=>handleAnswer(option)}>{option}</button>
          )
          )
        }
      </div>
      <div className='time-left'>Time Left : <span>{timer}s</span></div>
    </div>
    )}
    </div>
    </>
  )
}

export default App
  