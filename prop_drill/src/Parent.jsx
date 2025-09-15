import { Children } from "./Children"

export const Parent = (props) => {

  const handleClick = () => {
    alert("Button Clicked");
  }

  return (
    <div className="Box">
        <h3>Parent</h3>
        <Children  handleClick={handleClick}/>
    </div>
  )
}
