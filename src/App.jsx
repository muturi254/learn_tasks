import './App.css'
import Form from './components/Form';
import Todos from './components/Todos';

function App() {

  const todos = ["Eat out", "Sleep", "Repeat", "Rest", "Eat out"];

  const handleClick = () => {
    console.log("Good morning");
    
  }

  
  return (
    <div>
     <Form />
      <Todos todos={todos} />

      <button onClick={handleClick}>click</button>
      
    </div>
  )
}

export default App


