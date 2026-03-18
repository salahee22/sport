import React from 'react'
import './Navbar.css'
import Barca from '../../assets/BarcaLogo.png'
import { Link, useLocation } from 'react-router-dom'

const TABS = [
    { label: "ACCUEIL",  path: "/"        },
    { label: "MESSI",    path: "/messi"   },
    { label: "LDC",      path: "/ldc"     },
    { label: "XI COMPO", path: "/compo"   },
    { label: "MON PÈRE", path: "/monpere" },
]

function Navbar() {
    const location = useLocation()
    return (
        <header className='nav1'>
            <div className="nav-top">
                <img src={Barca} alt="Barca Logo" className='logo' />
                <div>
                    <h1 className='title'>FOOTIX</h1>
                    <p className='sub-title'>BARÇA FAN SITE</p>
                </div>
                <div className='btn'>
                    <button className='live'>🔴 EN DIRECT</button>
                </div>
            </div>
            <nav className='nav2'>
                {TABS.map((t, i) => (
                    <Link
                        key={i}
                        to={t.path}
                        className={`list-cnt ${location.pathname === t.path ? 'list-cnt--active' : ''}`}
                    >
                        {t.label}
                    </Link>
                ))}
            </nav>
        </header>
    )
}

export default Navbar