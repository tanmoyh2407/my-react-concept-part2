import Counter from './Counter';
import './App.css'
import Batsman from './Batsman';

function App() {

  function handleClick() {
    alert('I am clicked');
  }

  const handleClick3 = () => {
    alert('Clicked 3');
  }

  const handleAdd5 = (num)=>{
    const newNum = num + 5;
    alert(newNum);
  }

  return (
    <>
      <h1>React Concept Part-2</h1>

      <Batsman></Batsman>
      <Counter></Counter>

      <button onClick={handleClick}>Click me</button>
      <button onClick={function handleClick2() { alert('Clicked2') }}>Click me 2</button>
      <button onClick={handleClick3}>Click me 3</button>
      <button onClick={() => alert('Clicked 4')}>Click me 4</button>

      <button onClick={()=>handleAdd5(5)}>Click add 5</button>
    </>
  )
}

export default App
