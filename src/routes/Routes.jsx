



import React from 'react'
import { Routes, Route } from 'react-router-dom'
import SignIn from '../components/signin/SignIn'
import App from '../App'

export const AppRoutes = () => {
  return (
    <Routes>
      <Route path='/' element={<App/>} />
      <Route path='/signin' element={<SignIn />} />
    </Routes>
  )
}

