import { useReducer } from 'react'


export const Reducer = () => {

    const initialState = [
        {id : 1 , name : "Dosa"}
    ];

    const [items,dispatch] = useReducer(reducer,initialState)
    
function reducer(state,action) {
    switch(action.type){
        case "ADD_ITEM":
            return[...state ,{id : Date.now() , name : action.payload}];
        case "UPDATE_ITEM":
            return state.map((item) => item.id === action.payload.id ? {...item , name : action.payload.newName} : item);
        case "DELETE_ITEM":
            return state.filter((item) => (item.name!==action.payload));
        default:
            return state;
    }
}

  return (
    <>
    <h1>Product List</h1>
    <button onClick={() => dispatch({ type : "ADD_ITEM" , payload : prompt("Enter item name : ")})}>Add Item</button>
    
    <ul>
        {items.map((item) => (
            <li key={item.id}>{item.name}
            <button onClick={() => dispatch({ type : "UPDATE_ITEM" , payload :{id : item.id, newName: prompt("Enter item name : ")}})}>Update</button>
            <button onClick={() => dispatch({type : "DELETE_ITEM" , payload : item.name})}>Delete</button>
            </li>
        ))}
    </ul>
    </>
  )
}