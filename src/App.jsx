import React from 'react'
import Header from './components/header/Header'
import Hero from './components/hero/Hero'
import bg from "./assets/bg.png"
import UpcomingMovies from './components/upcoming/UpcomingMovies'
import bgtwo from "./assets/bgtwo.png"
// import { AppRoutes } from './routes/Routes'


const App = () => {
  return (
    <div>
      <div style={{backgroundImage: `url(${bg})`,backgroundSize: "1594px 870px",backgroundPosition: "center"}}>
      <Header/>
      <Hero/>
      </div>
      <div style={{backgroundImage: `url(${bgtwo})`, backgroundSize: "cover" , backgroundPosition:"center"}}>
      <UpcomingMovies />
      </div>
    </div>
  )
}

export default App