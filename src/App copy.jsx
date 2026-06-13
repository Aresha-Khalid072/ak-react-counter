import React, { useState } from 'react'

const App = () => {
  // let counter=15;

  const [counter,setCounter]=useState(15);
  const addValue=()=>{
   
    // setCounter(counter+1);
     setCounter(prevCounter =>prevCounter +1);
     setCounter(prevCounter =>prevCounter +1);
     setCounter(prevCounter =>prevCounter +1);
     setCounter(prevCounter =>prevCounter +1);
  }
  const decValue=()=>{
    setCounter(counter-1);
  }

  
  

  return (
    <div>
      
      <h1>AK aur React</h1>
      <h2>Counter Value : {counter}</h2>
      <button onClick={addValue}>Add Value</button>
      <br/>
      <button onClick={decValue}>Decrease Value</button>
    </div>
  )
}

export default App
