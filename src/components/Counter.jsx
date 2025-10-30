import React from 'react'
import { useState  } from "react";
import "./counter.css";


const Counter = () => {
    const [countValue , setCountValue] = useState(0);
  
 
return (
    <div>
      <div>
          <h2>Counter</h2>
          <h1>{countValue}</h1>

        <div className="btn-group">
         <button className="counter-btn" onClick={() => setCountValue(countValue + 1)}>Increment</button>
         <button className="counter-btn" onClick={() => setCountValue(countValue - 1)}>Decrement</button>
          </div>
        </div>  
    </div>
    
  )
}

export default Counter