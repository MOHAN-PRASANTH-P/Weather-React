import React, { useReducer } from 'react'

const initialtask = [];

const TODO_TASK = {
    ADD_TASK : "ADD_TASK",
    DELETE_TASK : "DELETE_TASK"
}

function reducer(state,action) {
    switch(action.type) {
        case TODO_TASK.ADD_TASK:
            return [...state,{id : state.length + 1 , name : action.playload}];
        case TODO_TASK.DELETE_TASK:
            return state.filter((task) => task.id !== action.playload);
        default:
            return state;
    }
}

export const Todo = () => {

    const [state,dispatch] = useReducer(reducer,initialtask);

    const addTask = (e) => {
        if(e.key === "Enter")
            dispatch({type : TODO_TASK.ADD_TASK , playload : e.target.value});
    }

    const deleteTask = (id) => {
        dispatch( { type : TODO_TASK.DELETE_TASK , playload : id});
    }

  return (
    <>
    <h3>Task Count  {state.length}</h3>
    <label htmlFor="task">Enter Task : </label>
    <input type="text" id="task" onKeyDown={(e) => {addTask(e)}}/>

    <ul>
        {state.map((todo) => (
            <li key={todo.id}>{todo.name}
            <button onClick={() => deleteTask(todo.id)}>Delete</button></li>
        ))}
    </ul>
    </>
  )
}