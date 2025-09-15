import { useState } from 'react'
import './App.css'

import leftarrow from "./assets/left arrow.jpg";
import rightarrow from "./assets/right arrow.jpg";

const days0fWeek= ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"]; 
const months = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];

function App() {

  const [selectedDate,setSelectedDate] = useState(new Date());

  const daysInmonth = () => {
    const daysArray = [];

    const firstDay = new Date(selectedDate.getFullYear(),selectedDate.getMonth(),1);

    const lastDay = new Date(selectedDate.getFullYear(),selectedDate.getMonth()+1,0);

    for(let i=0 ; i<firstDay.getDay() ; i++)
    {
      daysArray.push(null);
    }

    for(let i=1 ; i<=lastDay.getDate() ; i++)
    {
      daysArray.push(new Date(selectedDate.getFullYear() , selectedDate.getMonth() , i));
    }

    return daysArray;
  };

  daysInmonth();

  const handleMonth = (e) => {
    const slectedMonth = parseInt(e.target.value,10);
    setSelectedDate(new Date(selectedDate.getFullYear(),slectedMonth,1));
  }

  let handleYear = (e) => {
    const selectedYear =  parseInt(e.target.value,10);
    setSelectedDate(new Date(selectedYear,selectedDate.getMonth(),1))
  }  
  
  const isSameday = ((date1,date2) => {
    return date1.getDate() === date2.getDate() && date1.getMonth() === date2.getMonth() && date1.getFullYear() === date2.getFullYear();
  })

  return (
    <>
    <div className="calender">
      <div className="header">
        <button onClick={() => {setSelectedDate(new Date(selectedDate.getFullYear(),selectedDate.getMonth() - 1, 1))
        }}><img src={leftarrow}/></button>
        <select value={selectedDate.getMonth()} onChange={handleMonth}>
          {months.map((months,index) => (
            <option key={index} value={index}>{months}</option>
          ))}
        </select>
        <select value={selectedDate.getFullYear()} onChange={handleYear}>
          {Array.from({length : 10} , (_,i) => selectedDate.getFullYear() - 5 + i).map((year) => (
            <option key={year} value={year}>{year}</option>
          ))}
        </select>
        <button onClick={() => {setSelectedDate(new Date(selectedDate.getFullYear(),selectedDate.getMonth() + 1, 1))
        }}><img src={rightarrow}/></button>
      </div>
      <div className='days0fWeek'>
        {days0fWeek.map((day) => (
          <div key={day}>{day}</div>
        ))}
      </div>
      <div className='days'>
        {daysInmonth().map((day,index) => (
          <div key={index} className={day ? (isSameday(day,new Date()) ? "current" : "day")  : "empty"}>{day ? day.getDate() : ""}</div>
        ))}
      </div>
    </div>
    </>
  )
}

export default App
