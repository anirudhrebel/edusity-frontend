import React from 'react'
import Navbar from './components/navbar/Navbar'
import Hero from './components/Hero/Hero'
import Programs from './components/programs/Programs'
import Title from './components/title/Title'
import About from './components/about/About'
import Campus from './components/campus/Campus'
import Testimonials from './components/testimonials/Testimonials'
import Contact from './components/contacts/Contact'
import Footer from './components/footer/Footer'
const App = () => {
  return (
    <div>
      <Navbar />
      <Hero />
      <div className="container">
        <Title subtitle = 'Our Program' title = 'What we Offer' />
        <Programs />
        <About />
        <Title subtitle = 'Gallery' title = 'Campus Photos' />
        <Campus />
        <Title subtitle = 'TESTIMONIALS' title = 'What Student Says' />
        <Testimonials />
        <Title subtitle = 'Contact Us' title = 'Get in Touch' />
        <Contact />
        <Footer />

      </div>
      
    </div>
  )
}

export default App