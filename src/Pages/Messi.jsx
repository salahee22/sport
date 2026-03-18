import React from 'react'
import './Messi.css'
import { Link } from 'react-router-dom'

const stats = [
    { val: "672", label: "Buts avec le Barça" },
    { val: "8",   label: "Ballons d'Or"        },
    { val: "778", label: "Matchs joués"        },
    { val: "1 🏆", label: "Coupe du Monde"     },
]

const ballosDor = [
    { year: 2023, award: "8e Ballon d'Or",  club: "Inter Miami"  },
    { year: 2021, award: "7e Ballon d'Or",  club: "PSG"          },
    { year: 2019, award: "6e Ballon d'Or",  club: "FC Barcelone" },
    { year: 2015, award: "5e Ballon d'Or",  club: "FC Barcelone" },
    { year: 2012, award: "4e Ballon d'Or",  club: "FC Barcelone" },
    { year: 2011, award: "3e Ballon d'Or",  club: "FC Barcelone" },
    { year: 2010, award: "2e Ballon d'Or",  club: "FC Barcelone" },
    { year: 2009, award: "1er Ballon d'Or", club: "FC Barcelone" },
]

const records = [
    { icon: "⚽", titre: "91 buts en une année",        desc: "Record mondial en 2012, jamais égalé"              },
    { icon: "👑", titre: "5 Ligues des Champions",      desc: "2006, 2009, 2011, 2015 avec le Barça"              },
    { icon: "🎯", titre: "303 passes décisives",         desc: "Meilleur passeur de l'histoire du Barça"           },
    { icon: "🏅", titre: "Champion du Monde 2022",      desc: "Qatar 2022 — But en finale contre la France"       },
    { icon: "📊", titre: "Meilleur buteur de La Liga",  desc: "474 buts en championnat espagnol"                  },
    { icon: "🌟", titre: "35 titres en carrière",       desc: "Le joueur le plus titré de l'histoire"             },
]

function Messi() {
    return (
        <div className='messi-page'>

           
            <nav className='messi-navbar'>
                <span className='messi-navbar-title'>🐐 Lionel Messi</span>
                <Link to='/' className='messi-navbar-back'>← Retour</Link>
            </nav>

            
            <div className='messi-hero'>
                <div className='messi-hero-stripes' />
                <div className='messi-hero-content'>
                    <p className='messi-hero-label'>🐐 LE MEILLEUR DE TOUS LES TEMPS</p>
                    <h1 className='messi-hero-title'>Lionel Messi</h1>
                    <p className='messi-hero-sub'>8 Ballons d'Or · 672 buts avec le Barça · Champion du Monde 2022</p>
                </div>
            </div>

            <div className='messi-content'>

               
                <div className='messi-stats-grid'>
                    {stats.map((s, i) => (
                        <div key={i} className='messi-stat-card'>
                            <p className='messi-stat-val'>{s.val}</p>
                            <p className='messi-stat-label'>{s.label}</p>
                        </div>
                    ))}
                </div>

               
                <h2 className='messi-section-title'>🥇 Ses 8 Ballons d'Or</h2>
                <div className='messi-ballons-grid'>
                    {ballosDor.map((b, i) => (
                        <div key={i} className='messi-ballon-card'>
                            <span className='messi-ballon-icon'>🥇</span>
                            <div>
                                <p className='messi-ballon-award'>{b.award}</p>
                                <p className='messi-ballon-detail'>{b.year} · {b.club}</p>
                            </div>
                        </div>
                    ))}
                </div>

                
                <h2 className='messi-section-title'>📊 Records & Exploits</h2>
                <div className='messi-records-grid'>
                    {records.map((r, i) => (
                        <div key={i} className='messi-record-card'>
                            <span className='messi-record-icon'>{r.icon}</span>
                            <div>
                                <p className='messi-record-titre'>{r.titre}</p>
                                <p className='messi-record-desc'>{r.desc}</p>
                            </div>
                        </div>
                    ))}
                </div>

            </div>
        </div>
    )
}

export default Messi