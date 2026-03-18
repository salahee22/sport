import React, { useRef, useState } from 'react'
import './Ldc.css'
import { Link } from 'react-router-dom'

import uefa        from '../assets/UEFA.png'
import mancity     from '../assets/city1.png'
import real        from '../assets/real.png'
import barca       from '../assets/BarcaLogo.png'
import newcastle   from '../assets/Newcastle1.png'
import arsenal     from '../assets/Arsenal.png'
import leverkusen  from '../assets/leverk.png'
import liverpool   from '../assets/liverpool.png'
import galatasaray from '../assets/galatasaray.png'
import psg         from '../assets/paris.png'

import bayern      from '../assets/Bayern.png'
import atalanta    from '../assets/atalanta.png'
import stade       from '../assets/stade.jpg'

function Ldc() {

  return (
    <div>
      <section className='ldc-page'>

       
        <nav className='ldc-navbar'>
          <img src={uefa} alt="UEFA" className='ldc-navbar-logo' />
          <span className='ldc-navbar-title'>Champions League</span>
          <div className='ldc-navbar-links'>
            <a href='#scores'    className='ldc-navbar-link'>Scores</a>
            <a href='#highlights' className='ldc-navbar-link'>Highlights</a>
            <a href='#palmares'  className='ldc-navbar-link'>Palmarès</a>
          </div>
          <Link to='/' className='ldc-navbar-back'>← Retour</Link>
        </nav>

        
        <div className='ldc-head'>
          <img src={uefa} alt="UEFA" className='ldc-photo' />
          <h3 className='UEFA-title'>UEFA</h3>
          <h1 className='ldc-name'>Ligue des Champions</h1>
          <p className='ldc-info'>La compétition européenne la plus prestigieuse</p>
        </div>

        
        <div className='ldc-content' id='scores'>
          <h2 className='ldc-section-title'>Résultats du jour</h2>

          <div className='ldc-scores-grid'>

            <div className='match-score-big'>
              <span className='statu-match'>TERMINÉ</span>
              <div className='match-score-big-row'>
                <div className='match-score-big-team'>
                  <img src={mancity} className='team-logo-img-big' />
                  <span className='team-name'>Man City</span>
                </div>
                <span className='score-big'>2 - 1</span>
                <div className='match-score-big-team match-score-big-team--right'>
                  <span className='team-name'>Real Madrid</span>
                  <img src={real} className='team-logo-img-big' />
                </div>
              </div>
            </div>

            <div className='match-score-big match-score-big--barca'>
              <span className='statu-match'>TERMINÉ</span>
              <div className='match-score-big-row'>
                <div className='match-score-big-team'>
                  <img src={barca} className='team-logo-img-big' />
                  <span className='team-name'>FC Barcelone</span>
                </div>
                <span className='score-big'>1 - 1</span>
                <div className='match-score-big-team match-score-big-team--right'>
                  <span className='team-name'>Newcastle</span>
                  <img src={newcastle} className='team-logo-img-big' />
                </div>
              </div>
            </div>

            <div className='match-score-big'>
              <span className='statu-match'>TERMINÉ</span>
              <div className='match-score-big-row'>
                <div className='match-score-big-team'>
                  <img src={arsenal} className='team-logo-img-big' />
                  <span className='team-name'>Arsenal</span>
                </div>
                <span className='score-big'>1 - 1</span>
                <div className='match-score-big-team match-score-big-team--right'>
                  <span className='team-name'>Leverkusen</span>
                  <img src={leverkusen} className='team-logo-img-big' />
                </div>
              </div>
            </div>

            <div className='match-score-big match-score-big--live'>
              <span className='statu-match statu-match--live'>
                <span className='live-dot' /> EN DIRECT
              </span>
              <div className='match-score-big-row'>
                <div className='match-score-big-team'>
                  <img src={liverpool} className='team-logo-img-big' />
                  <span className='team-name'>Liverpool</span>
                </div>
                <span className='score-big'>1 - 1</span>
                <div className='match-score-big-team match-score-big-team--right'>
                  <span className='team-name'>Galatasaray</span>
                  <img src={galatasaray} className='team-logo-img-big' />
                </div>
              </div>
            </div>

            <div className='match-score-big'>
              <span className='statu-match'>21:00</span>
              <div className='match-score-big-row'>
                <div className='match-score-big-team'>
                  <img src={psg} className='team-logo-img-big' />
                  <span className='team-name'>PSG</span>
                </div>
                <span className='score-big'>- - -</span>
                <div className='match-score-big-team match-score-big-team--right'>
                  <span className='team-name'>Chelsea</span>
                  <img src={chelsea} className='team-logo-img-big' />
                </div>
              </div>
            </div>

            <div className='match-score-big match-score-big--live'>
              <span className='statu-match statu-match--live'>
                <span className='live-dot' /> EN DIRECT
              </span>
              <div className='match-score-big-row'>
                <div className='match-score-big-team'>
                  <img src={bayern} className='team-logo-img-big' />
                  <span className='team-name'>Bayern</span>
                </div>
                <span className='score-big'>1 - 1</span>
                <div className='match-score-big-team match-score-big-team--right'>
                  <span className='team-name'>Atalanta</span>
                  <img src={atalanta} className='team-logo-img-big' />
                </div>
              </div>
            </div>

          </div>
        </div>

        
        <div className='ldc-content' id='highlights'>
          <h2 className='ldc-section-title'>Highlights</h2>
          <div className='ldc-stories-track'>

            <div className='story-bubble'>
              <div className='story-circle' style={{ borderColor: '#f5c518' }}>
                <span>🏆</span>
              </div>
              <p className='story-title'>Man of the Match</p>
              <span className='story-sub'>Stats</span>
            </div>

            <div className='story-bubble'>
              <div className='story-circle' style={{ borderColor: '#00c8ff' }}>
                <span>⚽</span>
              </div>
              <p className='story-title'>Buts</p>
              <span className='story-sub'>Top goal</span>
            </div>

            <div className='story-bubble'>
              <div className='story-circle' style={{ borderColor: '#ff7c3a' }}>
                <span>🧤</span>
              </div>
              <p className='story-title'>Arrêts</p>
              <span className='story-sub'>Top save</span>
            </div>

            <div className='story-bubble'>
              <div className='story-circle' style={{ borderColor: '#00c8ff' }}>
                <span>💫</span>
              </div>
              <p className='story-title'>Mbappé</p>
              <span className='story-sub'>Stats</span>
            </div>

            <div className='story-bubble'>
              <div className='story-circle' style={{ borderColor: '#00c8ff' }}>
                <span>🔵🔴</span>
              </div>
              <p className='story-title'>ATM – TOT</p>
              <span className='story-sub'>Résumé</span>
            </div>

            <div className='story-bubble'>
              <div className='story-circle' style={{ borderColor: '#004d9f' }}>
                <span>🎯</span>
              </div>
              <p className='story-title'>NEW – BAR</p>
              <span className='story-sub'>Résumé</span>
            </div>

          </div>
        </div>

        
        <div className='ldc-content' id='palmares'>
          <h2 className='ldc-section-title'>Les 10 Derniers Vainqueurs</h2>
          <div className='winners-list'>

            <div className='winner-card'>
              <span className='winner-rank'>1</span>
              <img src={real} className='winner-logo-img' />
              <div className='winner-info'>
                <p className='winner-name'>Real Madrid</p>
                <span className='final-game'>Real Madrid 2-0 Dortmund · Wembley</span>
              </div>
              <span className='winner-year'>2023-24</span>
            </div>

            <div className='winner-card'>
              <span className='winner-rank'>2</span>
              <img src={mancity} className='winner-logo-img' />
              <div className='winner-info'>
                <p className='winner-name'>Manchester City</p>
                <span className='final-game'>Man City 1-0 Inter · Atatürk</span>
              </div>
              <span className='winner-year'>2022-23</span>
            </div>

            <div className='winner-card'>
              <span className='winner-rank'>3</span>
              <img src={real} className='winner-logo-img' />
              <div className='winner-info'>
                <p className='winner-name'>Real Madrid</p>
                <span className='final-game'>Real Madrid 1-0 Liverpool · Stade de France</span>
              </div>
              <span className='winner-year'>2021-22</span>
            </div>

            <div className='winner-card'>
              <span className='winner-rank'>4</span>
              <img src={chelsea} className='winner-logo-img' />
              <div className='winner-info'>
                <p className='winner-name'>Chelsea</p>
                <span className='final-game'>Chelsea 1-0 Man City · Atatürk</span>
              </div>
              <span className='winner-year'>2020-21</span>
            </div>

            <div className='winner-card'>
              <span className='winner-rank'>5</span>
              <img src={bayern} className='winner-logo-img' />
              <div className='winner-info'>
                <p className='winner-name'>Bayern Munich</p>
                <span className='final-game'>Bayern 1-0 PSG · Lisbonne</span>
              </div>
              <span className='winner-year'>2019-20</span>
            </div>

            <div className='winner-card'>
              <span className='winner-rank'>6</span>
              <img src={liverpool} className='winner-logo-img' />
              <div className='winner-info'>
                <p className='winner-name'>Liverpool</p>
                <span className='final-game'>Liverpool 2-0 Tottenham · Wanda</span>
              </div>
              <span className='winner-year'>2018-19</span>
            </div>

            <div className='winner-card'>
              <span className='winner-rank'>7</span>
              <img src={real} className='winner-logo-img' />
              <div className='winner-info'>
                <p className='winner-name'>Real Madrid</p>
                <span className='final-game'>Real Madrid 3-1 Liverpool · Kyiv</span>
              </div>
              <span className='winner-year'>2017-18</span>
            </div>

            <div className='winner-card'>
              <span className='winner-rank'>8</span>
              <img src={real} className='winner-logo-img' />
              <div className='winner-info'>
                <p className='winner-name'>Real Madrid</p>
                <span className='final-game'>Real Madrid 4-1 Juventus · Cardiff</span>
              </div>
              <span className='winner-year'>2016-17</span>
            </div>

            <div className='winner-card'>
              <span className='winner-rank'>9</span>
              <img src={real} className='winner-logo-img' />
              <div className='winner-info'>
                <p className='winner-name'>Real Madrid</p>
                <span className='final-game'>Real Madrid 1-1 (5-3 TAB) Atlético · San Siro</span>
              </div>
              <span className='winner-year'>2015-16</span>
            </div>

            <div className='winner-card winner-card--barca'>
              <span className='winner-rank'>10</span>
              <img src={barca} className='winner-logo-img' />
              <div className='winner-info'>
                <p className='winner-name'>FC Barcelone</p>
                <span className='final-game'>FC Barcelone 3-1 Juventus · Berlin</span>
              </div>
              <span className='winner-year'>2014-15</span>
            </div>

          </div>
        </div>

       
        <div className='ldc-stade-footer'>
          <img src={stade} alt="Stade UCL" className='stade-img' />
          <div className='stade-overlay'>
            <p className='stade-label'>UEFA CHAMPIONS LEAGUE</p>
            <h2 className='stade-title'>La plus grande scène du football européen</h2>
            <p className='stade-sub'>Là où les légendes naissent</p>
          </div>
        </div>

      </section>
    </div>
  )
}

export default Ldc