import React from 'react'
import './Footer.css'

function Footer() {
    return (
        <footer className="footer">
            <div className="footer-stripes">
                {["#004d9f", "#a50044", "#004d9f", "#a50044", "#004d9f"].map((c, i) => (
                    <div key={i} className="footer-stripe" style={{ background: c }} />
                ))}
            </div>
            <p className="footer-text"> · Més que un Club · </p>
            <div className="footer-line" />
        </footer>
    )
}

export default Footer