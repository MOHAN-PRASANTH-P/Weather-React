import React, { useContext } from 'react'
import { GrandContext } from './GrandParent';

export const Children = ({data , handleClick}) => {

  const value = useContext(GrandContext);

  return (
    <div className='Box'>
        <h3>Children</h3>
        <button onClick={handleClick}>Click here</button>
        <p>{value}</p>
    </div>
  )
}