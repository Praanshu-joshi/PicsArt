import Navbar from './components/Navbar'
import Footer from './components/Footer'
import {Routes,Route} from 'react-router-dom'
import Home from './pages/Home'
import About from './pages/About'
import Product from './pages/Product'
import NotFound from './components/NotFound'
import Mens from './pages/Mens'
import Womens from './pages/Womens'
import Track from './components/Track'
import { useState } from 'react'
import { PageContext,LimitContext } from './Context'
import Contact from './components/Contact'
const App = () => {
  const[arr,setarr]=useState([])
  const[page,setpage]=useState(1)
  const[limit,setlimit]=useState(12)
  return (

    <PageContext.Provider value={{page,setpage}}>
    <LimitContext.Provider value={{limit,setlimit}}>

    
             <div className='h-screen w-screen bg-black text-white'>
      <Navbar></Navbar>
      {/* <Track></Track> */}
      <Routes>
        <Route path='/' element={<Home arr={arr} setarr={setarr}></Home>}></Route>
        <Route path='/about' element={<About></About>}></Route>
        <Route path='/contact' element={<Contact></Contact>}>
            {/* <Route path='men' element={<Mens></Mens>}></Route>
            <Route path='women' element={<Womens></Womens>}></Route> */}
        </Route>
        <Route path='*' element={NotFound()}></Route>
      </Routes>
      <Footer arr={arr} setarr={setarr}></Footer>
    </div>


     </LimitContext.Provider>
    </PageContext.Provider>
   

  )
}

export default App
