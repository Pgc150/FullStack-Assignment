import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import { Routes,Route, Navigate } from 'react-router-dom'
import './App.css'
import Home from './pages/Home'
import Login from './pages/Login'
import Signup from './pages/Signup'
import Navbar from './components/Navbar'
import { Toaster } from "react-hot-toast";
import { useAuthStore } from './Store/useAuthStore'
import Dashboard from './pages/Dashboard'

function App() {
  const{authUser,isSigningUp,isLoggingIn} = useAuthStore();
  return (
    <>
    <Navbar/>
    <Toaster position="top-center" />
    
    <Routes>
      <Route path="/" element={authUser ? <Home/>: <Navigate to="/login"/>} />
      <Route path="/login" element={<Login/>} />
      <Route path="/signup" element={!authUser? <Signup/>:<Navigate to="/login"/>} />
      <Route path="/dashboard" element={<Dashboard/>}/>
    </Routes>

    </>
  )
}

export default App
