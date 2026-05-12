import { BrowserRouter, Route, Routes } from 'react-router-dom'
import { Home } from './home'
import { Project } from './pages/projects'
import { About } from './pages/about'
import Services from './pages/services'
import { Contact } from './pages/contact'
import { Navbar } from './components/navbar'
import { Signup } from './pages/signup'
import { Login } from './pages/login'
import { Forgot } from './pages/forgot'
import { ScrollToTop } from './ScrollToTop'
import { AppProvider } from './context/AppContext'
import Prayer from './pages/prayer'
import Cart from './pages/cart'
import Favorites from './pages/favorites'


function App() {
  return (
    <AppProvider>
      <BrowserRouter>
        <ScrollToTop />
        <Navbar />
        <Routes>
          <Route path='/' element={<Home />} />
          <Route path='/services' element ={<Services />} />
          <Route path='/projects' element ={<Project />} />
          <Route path='/about' element ={<About />} />
          <Route path='/contact' element ={<Contact />} />
          <Route path='/signup' element ={<Signup />} />
          <Route path='/login' element ={<Login />} />
          <Route path='/forgot' element ={<Forgot />} />
          <Route path='/prayer' element ={<Prayer />} />
          <Route path='/cart' element ={<Cart />} />
          <Route path='/favorites' element ={<Favorites />} />
        </Routes>
      </BrowserRouter>
    </AppProvider>
  )
}

export default App
