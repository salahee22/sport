import React, { useState } from 'react'
import './Compo.css'
import { Link } from 'react-router-dom'

const joueurs = [
    { pos: "GK", nom: "Gianluigi Buffon",   club: "Juventus",     posColor: "#d97706" },
    { pos: "RB", nom: "Roberto Carlos",         club: "Real Madrid", posColor: "#16a34a" },
    { pos: "CB", nom: "Sergio Ramos",       club: "Real Madrid",  posColor: "#15803d" },
    { pos: "CB", nom: "Giorgio Chiellini",  club: "Juventus",     posColor: "#15803d" },
    { pos: "LB", nom: "Dani alves",   club: "Real Madrid",  posColor: "#16a34a" },
    { pos: "CM", nom: "Xavi Hernández",    club: "Real Madrid", posColor: "#1d4ed8" },
    { pos: "CM", nom: "Sergio Busquets",  club: "Real Madrid", posColor: "#1d4ed8" },
    { pos: "CM", nom: "Andrés Iniesta",    club: "Real Madrid", posColor: "#1d4ed8" },
    { pos: "RW", nom: "Cristiano Ronaldo", club: "Real Madrid",  posColor: "#b91c1c" },
    { pos: "ST", nom: "Luis Suárez",       club: "FC Barcelone", posColor: "#991b1b" },
    { pos: "LW", nom: "Lionel Messi",      club: "FC Barcelone", posColor: "#b91c1c" },
] 

const rangees = [
    ["RW", "ST", "LW"],
    ["CM", "CM", "CM"],
    ["RB", "CB", "CB", "LB"],
    ["GK"],
]

function Compo() {
    const [selected, setSelected] = useState(null)
    const pool = joueurs.map(j => ({ ...j, _used: false }))
    const pick = (pos) => {
        const j = pool.find(x => x.pos === pos && !x._used)
        if (j) j._used = true
        return j
    }

    return (
        <div className='compo-page'>

           
            <nav className='compo-navbar'>
                <span className='compo-navbar-title'>🧩 Meilleure XI</span>
                <Link to='/' className='compo-navbar-back'>← Retour</Link>
            </nav>

          
            <div className='compo-banner'>
                <div className='compo-banner-stripes' />
                <div className='compo-banner-content'>
                    <p className='compo-banner-label'>FORMATION 4-3-3</p>
                    <h1 className='compo-banner-title'>Meilleure Composition</h1>
                    <p className='compo-banner-sub'>Le onze légendaire de tous les temps</p>
                </div>
            </div>

            <div className='compo-content'>

                
                <div className='pitch'>
                    <div className='pitch-deco-line' />
                    <div className='pitch-deco-circle' />
                    

                    {rangees.map((rangee, ri) => (
                        <div key={ri} className='pitch-row'>
                            {rangee.map((pos, pi) => {
                                const j = pick(pos)
                                return j ? (
                                    <div
                                        key={pi}
                                        className={`pitch-player ${selected?.nom === j.nom ? 'pitch-player--selected' : ''}`}
                                        onClick={() => setSelected(selected?.nom === j.nom ? null : j)}
                                    >
                                        <div
                                            className='pitch-pos-circle'
                                            style={{ background: j.posColor, boxShadow: `0 4px 14px ${j.posColor}88` }}
                                        >
                                            {j.pos}
                                        </div>
                                        <p className='pitch-player-nom'>{j.nom.split(" ").slice(-1)[0]}</p>
                                        <p className='pitch-player-flag'>{j.flag}</p>
                                    </div>
                                ) : null
                            })}
                        </div>
                    ))}

                    
                </div>

               
                {selected && (
                    <div className='compo-fiche'>
                        <div className='compo-fiche-pos' style={{ background: selected.posColor }}>
                            {selected.pos}
                        </div>
                        <div className='compo-fiche-info'>
                            <p className='compo-fiche-nom'>{selected.flag} {selected.nom}</p>
                            <p className='compo-fiche-club'>{selected.club}</p>
                        </div>
                        <button className='compo-fiche-close' onClick={() => setSelected(null)}>✕</button>
                    </div>
                )}

                
                <h2 className='compo-section-title'>Liste complète</h2>
                <div className='compo-list'>
                    {joueurs.map((j, i) => (
                        <div
                            key={i}
                            className='compo-row'
                            onClick={() => setSelected(j)}
                        >
                            <div className='compo-row-pos' style={{ background: j.posColor }}>
                                {j.pos}
                            </div>
                            <span className='compo-row-flag'>{j.flag}</span>
                            <div className='compo-row-info'>
                                <p className='compo-row-nom'>{j.nom}</p>
                                <p className='compo-row-club'>{j.club}</p>
                            </div>
                        </div>
                    ))}
                </div>

            </div>
        </div>
    )
}

export default Compo