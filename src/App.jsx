import './App.css'
import Navbar from './Components/Navbar/Navbar'
import Footer from './Components/Navbar/Footer/Footer'
import HeroSec from './Components/Navbar/HeroSec/HeroSec'
import MonPere from './Pages/Monpere'
import Ldc from './Pages/Ldc'
import Messi from './Pages/Messi'
import Compo from './Pages/Compo'
import { Route, Routes, useLocation } from 'react-router-dom'

const PAGES_SANS_NAVBAR = ['/monpere', '/ldc']
const PAGES_SANS_FOOTER = ['/monpere', '/ldc']

function App() {
    const location = useLocation()
    const sansNavbar = PAGES_SANS_NAVBAR.includes(location.pathname)
    const sansFooter = PAGES_SANS_FOOTER.includes(location.pathname)

    return (
        <>
            {!sansNavbar && <Navbar />}
            <Routes>
                <Route path='/'        element={<HeroSec />} />
                <Route path='/ldc'     element={<Ldc />}     />
                <Route path='/monpere' element={<MonPere />} />
                <Route path='/messi'   element={<Messi />}   />
                <Route path='/compo'   element={<Compo />}   />
            </Routes>
            {!sansFooter && <Footer />}
        </>
    )
}

export default App