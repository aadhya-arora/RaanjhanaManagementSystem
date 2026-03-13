import { useState } from 'react'
import { BrowserRouter as Router, Routes, Route } from "react-router-dom"
import SignUp from './auth/SignUp.jsx'
import MainRole from './roles/mainRole.jsx';

function App() {
  const [count, setCount] = useState(0)

  return (
   <Router>
      <Routes>
        <Route path="/" element={<SignUp />} />
        <Route path="/mainRole" element={<MainRole />} />
      </Routes>
    </Router>
     
  )
}

export default App
