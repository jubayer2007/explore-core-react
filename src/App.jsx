import { useState } from 'react'
import './App.css'
import Counter from './Counter'

function App() {
  const [count, setCount] = useState(0)

  function handleClick (){
    alert("I am Clicked")
  }

  function handleAdd893 (num){
    const newNum = num + 893;
    alert(newNum)
  }

  return (
    <>
      <h1>Explore Core React</h1>

      <Counter></Counter>
      <div className="btn">
        <button className='btn-icon' onClick={handleClick}>Button-1</button>
        <button className='btn-icon' onClick={() => alert("I am Clicked")}>Button-1</button>
        <button className='btn-icon' onClick={() => handleAdd893(24)}>Button-1</button>
      </div>
    </>
  )
}

export default App
