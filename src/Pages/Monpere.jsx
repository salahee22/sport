import React, { useState } from 'react'
import './Monpere.css'
import { useNavigate } from 'react-router-dom'
import brahim from '../assets/brahim.jpg'

function MonPere() {
    const [photoActive, setPhotoActive] = useState(0)
    const navigate = useNavigate()

    const photos = [
        { title: "Premier ballon, premières promesses",         img: brahim },
        { title: "En pleine action, stade du 5 Juillet, Alger", img: null },
        { title: "Levée du trophée, stade du 5 Juillet, Alger", img: null },
        { title: "Les adieux",                                   img: null },
    ]
     
    const parcours = [
        {
            club: "JSM Chéraga (Jeunes)",
            detail: "Il a fait ses débuts dans le club de sa ville natale, avant de se faire remarquer par les recruteurs de l'USM Alger."
        },
        {
            club: "USM Alger",
            detail: "Il a passé la majeure partie de sa carrière ici. Plusieurs titres nationaux et pilier de l'équipe pendant de nombreuses années."
        },
        {
            club: "NAHD",
            detail: "Après son passage à l'USM Alger, il a rejoint le NAHD où il a continué à briller en tant que gardien de but."
        },
        {
            club: "JSM Chéraga",
            detail: "Il a terminé sa carrière là où tout a commencé, au JSM Chéraga."
        },
    ]

    const titres = [
        { trophee: "🏆", nom: "Coupe d'Algérie",              club: "USM Alger & NAHD" },
        { trophee: "⬆️", nom: "Accession en Ligue 1",         club: "NAHD" },
        { trophee: "🧤", nom: "Meilleur gardien de la saison", club: "USM Alger" },
    ]

    return (
        <div className="pere-page">

            
            <button className="pere-back-btn" onClick={() => window.history.back()}>
                ← Retour
            </button>

            
            <div className="pere-header">
                <span className="pere-corner tl">✦</span>
                <span className="pere-corner tr">✦</span>
                <span className="pere-corner bl">✦</span>
                <span className="pere-corner br">✦</span>

                <p className="pere-label">— Hommage —</p>
                <h1 className="pere-nom">Salaheddine Brahim</h1>
                <p className="pere-surnom">« Le Tigre en Or »</p>
                <p className="pere-info">1975 — Alger, Algérie · Gardien de but</p>
                <div className="pere-citation">
                    " Le football, c'est plus que un sport "
                </div>
            </div>

            <div className="pere-content">

                
                <h2 className="pere-section-title">✦ Galerie ✦</h2>
                <div className="pere-photos-grid">
                    {photos.map((ph, i) => (  
                        
                        <div
                            key={i}
                            className={`pere-photo-card ${photoActive === i ? 'pere-photo-card--active' : ''}`}
                            onClick={() => setPhotoActive(i)}
                        >
                           
                            {ph.img
                                ? <img src={ph.img} alt={ph.title} className="pere-photo-img" />
                                : <div className="pere-photo-placeholder">📷</div>
                            }
                            <p className="pere-photo-title">{ph.title}</p>
                        </div>
                    ))}
                </div>

                
                <div className="pere-photo-big">
                    {photos[photoActive].img
                        ? <img src={photos[photoActive].img} alt="" className="pere-photo-big-img" />
                        : <div className="pere-photo-big-placeholder">📷</div>
                    }
                    <p className="pere-photo-big-title">{photos[photoActive].title}</p>
                   
                </div>

                
                <h2 className="pere-section-title">✦ Parcours ✦</h2>
                <div className="pere-timeline">
                    {parcours.map((p, i) => (
                        <div key={i} className="pere-timeline-item">
                            <div className="pere-timeline-dot">
                                <div className="pere-timeline-dot-inner" />
                            </div>
                            <div className="pere-timeline-card">
                                <p className="pere-timeline-club">{p.club}</p>
                                <p className="pere-timeline-detail">{p.detail}</p>
                            </div>
                        </div>
                    ))}
                </div>

              
                <h2 className="pere-section-title">✦ Titres ✦</h2>
                <div className="pere-titres-grid">
                    {titres.map((t, i) => (
                        <div key={i} className="pere-titre-card">
                            <span className="pere-titre-icon">{t.trophee}</span>
                            <div>
                                <p className="pere-titre-nom">{t.nom}</p>
                                <p className="pere-titre-club">{t.club}</p>
                            </div>
                        </div>
                    ))}
                </div>

            </div>

           
            <div className="pere-footer">
                ✦ Salaheddine Brahim · FootWorld ✦
            </div>

        </div>
    )
}

export default MonPere