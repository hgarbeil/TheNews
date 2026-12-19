import { useState } from 'react'
import './App.css'
import Home from './pages/Home'
import Weather from './pages/Weather'
import Navbar from './components/Navbar'
import { BrowserRouter, Routes, Route } from "react-router-dom";

function App() {
  return (
    <BrowserRouter>
    <Navbar />
    <Routes>
     <Route path='/TheNews/:fname' element={<Home />} />
     <Route path='/TheNews/Weather' element={<Weather />} />
    </Routes>
    </BrowserRouter>
    
    
  
  )
}

export default App
