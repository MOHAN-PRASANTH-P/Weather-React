export const Header = () => {
let customCSS="code";
const isLoggedin = true;
const greeting = isLoggedin ? <p>Welcome Back..</p> : <p>Please Log in.</p>
const items=["Item 1","Item 2","Item 3","Item 4"]
  return (
   <>
     <div>
        <h1 className="bannerText">Mohan Prasanth</h1>
        <p className="slogan">Learn more be Smart</p>

        <p className={customCSS}>25+45={25+45}</p>

        {/* JSX Conditional Rendering */}
        <p className="greet">{greeting}</p>
        <ul>
            {items.map((item,index)=>
              (<li key={index}>{item}</li>) 
            )}
        </ul>
     </div>
   </>
  )
} 
