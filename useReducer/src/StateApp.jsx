import React, { useState } from 'react'

export const StateApp = () => {

    const [items,setItems] = useState([]);

    const addItem = (item) => {
        setItems([...items , {id : Date.now() , name : item}]);
    }

    const deleteItem = (name) => {
        setItems(items.filter((item) => item.name!==name))
    };

  return (
    <>
    <h1>Product List</h1>
    <button onClick={() => addItem(prompt())}>Add Item</button>
    <ul>
        {items.map((item) => (
            <li key={item.id}>{item.name}
            <button onClick={() => deleteItem(item.name)}>Delete</button>
            </li>
        ))}
    </ul>
    </>
  )
}