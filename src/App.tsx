import { useEffect, useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {
  const [count, setCount] = useState(0)
  // The value within useState is default
  const [show, setShow] = useState(false)

  // App mount
  // useEffect(() => {
  //   alert("Hello");
  // }, [])

  useEffect(() => {
    console.log("Update: " + count)
  }, [count])

  return (
    <div className="app">
      <h1>React demo</h1>
      <h1>{count}</h1>
      <button onClick={() => setCount((c) => c + 1)}>
        Increment count
      </button>
      { show && <h2>Show name</h2> }
      { show && <Child></Child>}
      <button onClick={() => setShow((s) => !s)}>
        Set show
      </button>
    </div>
  )
}

const Child = () => {
  return <>
    <h3>I am child</h3>
  </>
}

export default App
