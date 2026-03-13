
import AddShow from './components/AddShow'
import AddMovie from './components/AddMovie'
import { BrowserRouter,Routes,Route } from 'react-router-dom'
import { ToastContainer } from 'react-toastify'
import Login from './components/Login'
import AddTheater from './components/AddTheater'
import UserRegistration from './components/UserRegistration'
import BookSeat from './components/BookSeat'
import React from 'react'

 import Booking from './components/Booking'
import ListMovies from './components/ListMovies'


const App = () => 
  {
  return (
    
      <BrowserRouter>
<ToastContainer/>
<Routes>
    <Route path="/" element={<Login/>}/>
    <Route path="/addmovie" element={<AddMovie/>}/>
    <Route path="/addshow" element={<AddShow/>}/>
    <Route path="/addtheater" element={<AddTheater/>}/>
<Route path="/adduser" element={<UserRegistration/>}/>
<Route path="/bookticket" element={<Booking/>}/>
<Route path="/bookSeat" element={<BookSeat/>}/>
<Route path="/listmovies" element={<ListMovies/>}/>


</Routes>

</BrowserRouter>
  
  )
}

export default App

