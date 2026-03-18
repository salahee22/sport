import React from 'react'
import Barca from '../../../assets/BarcaLogo.png'
import flick1 from '../../../assets/flick.jpg'
import laporta1 from '../../../assets/Laporta.jpg'
import pedri1 from '../../../assets/pedri.jpg'
import yamal from '../../../assets/lamine.jpg'
import campnou1 from '../../../assets/noucamp.avif'
import laporta2 from '../../../assets/president.jpg'
import equipe from '../../../assets/club.jpg'
import leo from '../../../assets/leo.jpg'
import ronni from '../../../assets/ronaldinho.jpg'
import ney from '../../../assets/neymar.jpg'
import iniesta from '../../../assets/iniesta.jpg'
import koeman from '../../../assets/448_koeman.jpg'
import { useNavigate } from 'react-router-dom'
import './HeroSec.css'

const actu = [
    { img: equipe,   tag: 'ÉQUIPE PREMIÈRE', time: '16 mars 26',  titre: 'Au moins un but marqué lors des 28 journées' },
    { img: pedri1,   tag: 'ÉQUIPE PREMIÈRE', time: '16 mars 26',  titre: '3e hat-trick de Raphinha' },
    { img: laporta2, tag: 'CLUB',            time: '15 mars 26',  titre: "Joan Laporta i Estruch, Président jusqu'en 2031" },
    { img: laporta1, tag: 'CLUB',            time: '15 mars 26',  titre: 'Laporta, réélu Président' },
]

const legends = [
    { name: 'Lionel Messi',   photo: leo,    poste: 'Attaquant',       matches: 778, goals: 672, assists: 303   },
    { name: 'Andrés Iniesta', photo: iniesta,poste: 'Milieu',          matches: 674, goals: 57,  assists: 140  },
    { name: 'Ronaldinho',     photo: ronni,  poste: 'Milieu offensif', matches: 207, goals: 70,  assists: 70 },
    { name: 'Neymar Jr.',     photo: ney,    poste: 'Attaquant',       matches: 186, goals: 105, assists: 76  },
    { name: 'Ronald Koeman',  photo: koeman, poste: 'Défenseur',       matches: 192, goals: 67,  assists: 20  },
]

const explore = [
    { icon: '🐐', label: 'Messi',             path: '/messi'   },
    { icon: '🏆', label: 'Champions League',   path: '/ldc'     },
    { icon: '🧩', label: 'XI Composition',     path: '/compo'   },
    { icon: '👨', label: 'Mon Père',           path: '/monpere' },
]

function HeroSec() {
    const navigate = useNavigate()

    return (
        <div>
            <section className='accueil-page'>

                <div className='accueil-content'>
                    <img src={Barca} alt="Barca Logo" className='logo-FCB' />
                    <h1 className='hero-title'>FC BARCELONE</h1>
                    <h3 className='hero-sub'>MÉS QUE UN CLUB</h3>
                    <p className='hero-descrip'>Tout l'univers Blaugrana — titres, légendes, stars et bien plus.</p>
                    <div className='titre'>
                        <div className='titre-item'><p className='nmb-titre'>27</p><p className='name-titre'>La Liga</p></div>
                        <div className='titre-item'><p className='nmb-titre'>5</p><p className='name-titre'>LDC</p></div>
                        <div className='titre-item'><p className='nmb-titre'>31</p><p className='name-titre'>Copa del Rey</p></div>
                        <div className='titre-item'><p className='nmb-titre'>3</p><p className='name-titre'>CDM</p></div>
                        <div className='titre-item'><p className='nmb-titre'>5</p><p className='name-titre'>Super UEFA</p></div>
                        <div className='titre-item'><p className='nmb-titre'>14</p><p className='name-titre'>Super Esp.</p></div>
                    </div>
                </div>

              
                <div className='actu'>
                    <h2 className='actu-title'>ACTUALITÉS DU BARÇA</h2>
                    <div className='box-actu'>
                        {actu.map((a, i) => (
                            <div key={i} className='actu-card'>
                                <div className='actu-img-wrap'>
                                    <img src={a.img} alt={a.titre} className='actu-img' />
                                </div>
                                <div className='actu-body'>
                                    <p className='actu-card-titre'>{a.titre}</p>
                                    <div className='actu-meta'>
                                        <span className='actu-tag'>■ {a.tag}</span>
                                        <span className='actu-time'>🕐 {a.time}</span>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                
                <div className='le-stade'>
                    <h2 className='camp-nou'>Spotify CAMP NOU</h2>
                    <p className='descrip-camp'>Découvrez le stade mythique du FC Barcelone.</p>
                    <div className='box-camp'>
                        <div className='card-camp1'>
                            <img src={campnou1} alt="Camp Nou" className='actu-img1' />
                            <p className='title-card'>HISTOIRE</p>
                            <p className='descrip-card'>Le Camp Nou a été inauguré en 1957 et est devenu le plus grand stade d'Europe avec une capacité de plus de 99 000 places.</p>
                        </div>
                    </div>
                </div>

                
                <div className='legendes'>
                    <h2 className='legendes-title'>Légendes du Barça</h2>
                    <p className='legendes-descrip'>Les plus grands joueurs de l'histoire du club.</p>
                    <div className='legende-list'>
                        {legends.map((l, i) => (
                            <div key={i} className='legende-card'>
                                <div className='legende-img-wrap'>
                                    <img src={l.photo} alt={l.name} className='legende-photo' />
                                    <div className='legende-overlay'>
                                        <div className='legende-overlay-stats'>
                                            <div className='overlay-stat'>
                                                <span className='overlay-val'>{l.matches}</span>
                                                <span className='overlay-label'>Matchs</span>
                                            </div>
                                            <div className='overlay-stat'>
                                                <span className='overlay-val'>{l.goals}</span>
                                                <span className='overlay-label'>Buts</span>
                                            </div>
                                            <div className='overlay-stat'>
                                                <span className='overlay-val'>{l.assists}</span>
                                                <span className='overlay-label'>Passes D.</span>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                                <div className='legende-info'>
                                    <h3 className='legende-name'>{l.name}</h3>
                                    <p className='legende-poste'>{l.poste}</p>
                                    <div className='legende-stats-row'>
                                        <div className='legende-stat'>
                                            <span className='stat-label'>MATCHS</span>
                                            <span className='stat-val'>{l.matches}</span>
                                            
                                            <span className='stat-saison-val'>{l.saison_matches}</span>
                                        </div>
                                        <div className='legende-stat'>
                                            <span className='stat-label'>BUTS</span>
                                            <span className='stat-val'>{l.goals}</span>
                                            
                                            <span className='stat-saison-val'>{l.saison_goals}</span>
                                        </div>
                                        <div className='legende-stat'>
                                            <span className='stat-label'>PASSES DÉC.</span>
                                            <span className='stat-val'>{l.assists}</span>
                                           
                                            <span className='stat-saison-val'>{l.saison_assists}</span>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

               
                <div className='fin-hero'>
                    <h2 className='le-reste'>EXPLORER</h2>
                    <div className='explore-box'>
                        {explore.map((e, i) => (
                            <div
                                key={i}
                                className='exp-card'
                                onClick={() => navigate(e.path)}
                            >
                                <span className='exp-icon'>{e.icon}</span>
                                <span className='exp-titre'>{e.label}</span>
                                <span className='exp-arrow'>›</span>
                            </div>
                        ))}
                    </div>
                </div>

            </section>
        </div>
    )
}

export default HeroSec