import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Header from './components/Header'
import Home from './pages/Home'
import Footer from './components/Footer'
import MeetOurTeam from './components/Team'
import ContactSection from './components/Contact.jsx'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <div className='min-h-screen' >
      <Header/>
      <Home/>
      <ContactSection/>
      <Footer/>
      </div>
    </>
  )
}

export default App
