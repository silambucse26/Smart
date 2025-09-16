import React from 'react'
import './Footer.css'

const Footer = () => {
  return (
    <div className='footer' id='footer'>
      <div className="footer-content">
        <div className="footer-content-left">
            <img  className='pic' src="download.png" alt="" />
            <p>PLAYSTORE</p>
            <div className="footer-social-icon">
                <img src="social (1).png" alt="" />
                <img src="twitter.png" alt="" />
                <img src="email (1).png" alt="" />
                <img src="social.png" alt="" />
                <img src="linkedin.png" alt="" />
            </div>
        </div>
        <div className="footer-content-centre">
                <h2>COMPANY</h2>
                <ul>
                    <li>HOME</li>
                    <li>ABOUT</li>
                    <li>DELIVERY</li>
                    <li>PRIVACY POLICY</li>
                </ul>
        </div>
        <div className="footer-content-right">
            <h2>GET IN TOUCH</h2>
            <ul>
                <li>91+ 8667262585</li>
                <li>contact@SMART.com</li>
            </ul>

        </div>
      </div>
      <p className="footer-copyright">
        Copyright 2025 @ SMART.com - All Right Reverved.
      </p><hr />
    </div>
  )
}

export default Footer