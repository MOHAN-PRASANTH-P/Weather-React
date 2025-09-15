import {useState} from "react";

export const RegFrm = () => {
  const [user,setUser] = useState({
    name:"",
    age:"",
    gender:"",
    isMarried : false,
    country:"",
    bio:""
  });
function changeHandler(e) {
  const name = e.target.name;
  const value=e.target.type=="checkbox" ? e.target.checked : e.target.value;
  setUser({...user, [name] : value}); 
}

  return (
    <>
    <div>
      <h1>Create Your Profile</h1>
      <hr></hr>
      <h2>Start from here🎯</h2>
      <div className='tableform'>
        <table className='table'>
          <tbody>
            <tr>
              <td>Name </td>
              <td>{user.name}</td>
            </tr>
            <tr>
              <td>Age </td>
              <td>{user.age}</td>
            </tr>
            <tr>
              <td>Gender </td>
              <td>{user.gender}</td>
            </tr>
            <tr>
              <td>Marital Status </td>
              <td>{user.isMarried ? "Married" : "UnMarried"}</td>
            </tr>
            <tr>
              <td>country </td>
              <td>{user.country}</td>
            </tr>
            <tr>
              <td>Bio  </td>
              <td>{user.bio}</td>
            </tr>
            </tbody>
        </table>
      </div>
      <form className="Input">
        <label>Name : <input type="text" placeholder="Enter Your Full Name" value={user.name} name="name" onChange={changeHandler}></input></label>
        <label>Age : <input type="number" placeholder="Enter your Age" value={user.age} onChange={changeHandler} name="age"></input></label>
        <div>
        <label>Male<input type="radio" name="gender" checked={user.gender=="Male"} value="Male" onChange={changeHandler}></input></label>
        <label>  Female<input type="radio" name="gender"  checked={user.gender=="Female"} value="Female" onChange={changeHandler}></input></label>
        </div>
        <label>Marital Status<input type="checkbox" checked={user.isMarried} name="isMarried" onChange={changeHandler}></input></label>
        <label>Select Country : 
          <select value={user.country} onChange={changeHandler} name="country">
            <option value="USA">USA</option>
            <option value="UK">UK</option>
            <option value="India">India</option>
          </select>
        </label>
        <label>About : <textarea value={user.bio} name="bio" onChange={changeHandler} placeholder="Write you're thoughts" rows="10" cols="20"></textarea></label>
      </form>
    </div>
    </>
  )
}
