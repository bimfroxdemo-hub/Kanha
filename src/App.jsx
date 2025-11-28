import React from 'react'
import Home from './pages/Home'
import About from './pages/About'
import Product from './pages/Product'
import Contect from './pages/Contact'
import Order from './pages/Order'
import Navbar from './componant/Navbar'
import Footer from './componant/Footer'
import { Route, Routes } from 'react-router-dom'

const App = () => {
  return (
    <>
    <div>

       <Navbar />
    <Routes>
      <Route path='/' element={<Home />} />
      <Route path='/About' element={<About />} />
      <Route path='/Product' element={<Product />}/>
      <Route path='/contact' element={<Contect />} />
      <Route path='/order' element={<Order />} />
    </Routes>
   <Footer />
    </div>

    </>
  )
}

export default App
