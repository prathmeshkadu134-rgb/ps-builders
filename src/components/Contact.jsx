import React from 'react'
import './Contact.css'

const Contact = () => {
  return (
    <section className='contact'>
        <div className="contact-container">
            <div className="contact-left">
                <div className="span-div">
                <span className='our-cont'>Our Contacts</span><br/>
                <span className='easy'>Easy to Contact Us</span><br/>
                <span>We always ready to help by providing the best services for you.<br/>we beleive a good blace to live can make your life better</span>
                </div>
                <div className="calls">
                    <div className="call-chat">
                        <div className="call">
                            <span>Call</span>
                            <span>021 123 145 14</span>
                            <button className='btn'>Call</button>
                        </div>
                        <div id="chat2" className="call">
                            <span>Chat</span>
                            <span>021 123 145 14</span>
                            <button className='btn'>Chat</button>
                        </div>
                    </div>
                    <div className="video-msg">
                        <div className="call">
                            <span>Video Call</span>
                            <span>021 123 145 14</span>
                            <button className='btn'>Video Call</button>
                        </div>
                        <div id="message2" className="call">
                            <span>Message</span>
                            <span>021 123 145 14</span>
                            <button className='btn'>Message</button>
                        </div>
                        </div>
                        
                </div>
            </div>
            <div className="contact-right">
                <div className="contact-img">
                    <img src="src\assets\contact.jpg" alt="" />
                </div>
            </div>
        </div>
    </section>
  )
}

export default Contact
