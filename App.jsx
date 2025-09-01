import React from 'react'
  import { ToastContainer, toast } from 'react-toastify';
  import 'react-toastify/dist/ReactToastify.css';
  import {BrowserRouter as Router} from 'react-router-dom';
  import "./App.css";
  import Navbar from './Components/Navbar'; 
  import Hero from './Components/Hero'; 
  import Gallery from './Components/Gallery'; 
  import Contact from './Components/Contact'; 
  import Pricing from './Components/Pricing'; 
  import Footer from './Components/Footer'; 
  import WorkoutSessions from './Components/WorkoutSessions.jsx'; 
  import BIMCalculator from './Components/BIMCalculator'; 

 

const App = () =>  {
  return (
    <Router>
      <Navbar/>
      <Hero/>
      <WorkoutSessions/>
      <Gallery/>
      <Pricing/>
      <Contact/>
      <BIMCalculator/>
      <Footer/>
      <ToastContainer theme='dark' position='top-center'/>
    </Router>
  )
}

export default App
