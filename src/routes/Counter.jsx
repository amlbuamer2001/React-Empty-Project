import React, { useState } from 'react'

export default function Counter() {

const [count, setCount] = useState(0);


  return (
    <div className='container'>
        <h1>
            Counter Page
        </h1>
        <div>
            <button className='btn btn-success' onClick={() => setCount(count + 1)}>Increment</button>
            <span className='mx-3'>
                {count}
            </span>
            <button className='btn btn-danger' onClick={() => setCount(count - 1)}>Decrement</button>
        </div>
    </div>
  )
}
