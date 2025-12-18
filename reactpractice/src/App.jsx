import React from 'react'
import Header from './components/Header'
import {BrowserRouter,Route,Routes} from 'react-router-dom'
import About from './pages/About'
import Home from './pages/Home'
import Products from './pages/Products'
import Signin from './pages/Signin'
import Signup from './pages/Signup'
import AdminDashboard from './pages/AdminDashboard'
import BuyerDashboard from './pages/BuyerDashboard'
import SellerDashboard from './pages/SellerDashboard'
import AddProduct from './pages/AddProduct'
import './App.css'
import './index.css'

function App() {
  return (
    <>
      <BrowserRouter>
      <Header/>
        <Routes>
           <Route path='/' element={<Home/>}/>
           <Route path='/about' element={<About/>}/>
           <Route path='/products' element={<Products/>}/>
           <Route path='/add-product' element={<AddProduct/>}/>
           <Route path='/signin' element={<Signin/>}/>
           <Route path='/signup' element={<Signup/>}/>
           <Route path='/admin' element={<AdminDashboard/>}/>
           <Route path='/buyer' element={<BuyerDashboard/>}/>
           <Route path='/seller' element={<SellerDashboard/>}/>
        </Routes>
      </BrowserRouter>
    </>
  )
}

export default App
