import React from 'react'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import PublicLayout from './components/Public/PublicLayout'
import Home from './components/Public/Home'
import UpcomeingEvents from './components/Public/UpcomeingEvents'
import About from './components/Public/About'
import AllEnevts from './components/Public/AllEnevts'
import Booking from './components/Public/Booking'
import AdminLayout from './components/admin/AdminLayout'
import AdminAddEvent from './components/admin/AdminAddEvent'
import Adminprofile from './components/admin/Adminprofile'
import Register from './components/admin/Register'
import 'react-toastify/dist/ReactToastify.css'
import Login from './components/admin/Login'
import { ToastContainer } from 'react-toastify'
import AdminBookingList from './components/admin/AdminBookingList'
import MyEvents from './components/admin/MyEvents'
import AdminProtected from './components/protecteds/AdminProtected'
import CustomerLoginPage from './components/Public/CustomerLoginPage'
import CustomerRegisterPage from './components/Public/CustomerRegisterPage'
import AboutUs from './components/Public/AboutUs'
import ContactUs from './components/Public/ContactUs'
import GraphChart from './components/admin/Graphchat'
import Eventdashboard from './components/admin/Eventdashboard'




const App = () => {
  return <>

    <div className='bg-black w-full'>
      <ToastContainer />
      <BrowserRouter>
        <Routes>
          <Route path='/' element={<PublicLayout />}>
            <Route path='' element={<Home />} />
            <Route path='events' element={<UpcomeingEvents />} />
            <Route path='about' element={<About />} />
            <Route path='aboutus' element={<AboutUs />} />
            <Route path='contactus' element={<ContactUs />} />
            <Route path='allevents' element={<AllEnevts />} />
            <Route path='booking/:id' element={<Booking />} />
            <Route path='*' element={<h1>Page Not Found</h1>} />
          </Route>
          <Route path='/admin' element={<AdminProtected compo={<AdminLayout />} />}>
            <Route path='addevnt' element={<AdminAddEvent />} />
            <Route path='adminprofile' element={<Adminprofile />} />
            <Route path='bookinglist' element={<AdminBookingList />} />
            <Route path='graf' element={<GraphChart />} />
            <Route path='eventdashboard/:id' element={<Eventdashboard />} />
            <Route path='myevent' element={<MyEvents />} />
            <Route path='*' element={<h1>Page Not Found</h1>} />
          </Route>
          <Route path='register' element={<Register />} />
          <Route path='login' element={<Login />} />
          <Route path='customerlogin' element={<CustomerLoginPage />} />
          <Route path='customerregister' element={<CustomerRegisterPage />} />
        </Routes>
      </BrowserRouter>
    </div>


  </>
}

export default App