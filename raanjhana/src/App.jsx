import { useState } from 'react'
import { BrowserRouter as Router, Routes, Route } from "react-router-dom"
import SignUp from './auth/SignUp.jsx'


function App() {
  const [count, setCount] = useState(0)

  return (
   <Router>
      <Routes>
        <Route path="/" element={<SignUp />} />
      </Routes>
    </Router>
     
  )
}

export default App
