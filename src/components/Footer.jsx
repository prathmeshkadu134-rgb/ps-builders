import React from 'react'
import './Footer.css'

const Footer = () => {
  return (
    <section className='footer'>
        <div className="footer-container">
            <div className="foo-left">
                <img src="src\assets\newlogo.png" alt="" width={150}/><br/>
                <span className='vision'>Our vision is to make all people<br/>the best place to live for them</span>
            </div>
            <div className="foo-right">
                <span className='info'>Information</span>
                <span className='address'>145 New York,FL 4571, USA</span>
                <div className="foo-menu">
                    <span>Property</span>
                    <span>Services</span>
                    <span>Products</span>
                    <span>About Us</span>
                </div>
            </div>
        </div>
    </section>
  )
}

export default Footer
