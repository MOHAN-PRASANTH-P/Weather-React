import { useState } from "react"


export const Cart = () => {
  const [User,setUser]=useState({name: "Name" , age: "age" , phone: "Ph No."})

  function changeHandler(e) {
    setUser({...User,[e.target.name]: e.target.value})
  }

  return (
    <>
    <h1>{User.name} , {User.age} , {User.phone}</h1>
    <form>
    <input type="text" placeholder="Enter Customer's Name" onChange={changeHandler}  name="name"></input>
    <input type="text" placeholder="Enter Customer's Age" onChange={changeHandler}  name="age"></input>
    <input type="text" placeholder="Enter Customer's Ph" onChange={changeHandler} name="phone"></input>
    </form>
    </>
  )
}
