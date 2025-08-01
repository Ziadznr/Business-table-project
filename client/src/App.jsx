import React from "react"
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import ProductList from './pages/ProductList';


function App() {
  

  return (
    <Router>
      <Routes>
        <Route path="/" element={<ProductList/>}/>
    </Routes>
    </Router>
  )
}

export default App
