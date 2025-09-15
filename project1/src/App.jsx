import { LearnComponents } from "./components/LearnComponents";

import { Header } from "./components/Header";
import { ChildComponent } from './components/ChildComponent';
import { Student } from './components/Student';
import { ArraySample } from './components/ArraySample';
import { OneOfSample } from './components/OneOfSample';
import { OneOfType } from './components/OneOfType';
import { FunctionSample } from './components/FunctionSample';
import './css/app.css'
function App() {
  const items=[
    {id: 1, name: "Item 1"},
    {id: 2, name: "Item 2"},
    {id: 3, name: "Item 3"},
  ];
  const handleClick = () => {
    alert("Button Clicked");
  };
  return (
  <>
    <div>Mohan's React Tutorial</div>
    <hr></hr>
    <LearnComponents />
    <Header />
    <Student name="Ram Kumar" age={24} isMarried={false}/>
    <Student name="Suresh" age={28} isMarried={true}/>
    <Student name="Jyothi" age={29} isMarried={true}/>
    <Student/>
    <ChildComponent>
      <p>This is a Paragraph 1</p>
      <p>This is a Paragraph 2</p>
      <p>This is a Paragraph 3</p>
    </ChildComponent>
    <ArraySample items={items}/>
    <OneOfSample  color="green"/>
    <OneOfType value="Hello"/>
    <OneOfType value={22}/>
    <OneOfType value={true}/>
    <div>
      <h1>Parent Component</h1>
    <FunctionSample handleClick={handleClick}/>
    </div>
  </>
  );
}

export default App;
