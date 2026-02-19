import React from 'react'
import './Hero.css'
import CountUp from 'react-countup'

const Hero = () => {
  return (
    <section className='hero'>
      <div className='hero-container'>
        <div className="hero-left">
          <div className="orange-circle"/>
          <div className="title">
            <h1> Discover<br/>Most Suitable<br/>Property</h1>
          </div>
          <div className="desc">
             <p>Property is any asset, tangible or intangible, that is owned and over which the owner has certain legal rights. </p>
             <p>It can be a physical object like a car or a house, or an intangible asset like a copyright or a patent. </p>
          </div>
          <div className="search-bar">
            <input type="text" />
            <button className="cnt-btn">
              Search
            </button>
          </div>
          <div className="stats">
            <div className="stat">
              <span><CountUp className='count' start={8500} end={9000} duration={4}/>
              <span className='plus'>+</span>
              </span><br/>
              <span className='stat-text'>Premium Products</span>
            </div>
            <div className="stat">
              <span><CountUp className='count' start={1800} end={2560} duration={4}/>
              <span className='plus'>+</span>
              </span><br/>
              <span className='stat-text'>Happy Customer</span>
            </div>
            <div className="stat">
              <span><CountUp className='count' end={25}/>
              <span className='plus'>+</span>
              </span><br/>
              <span className='stat-text'>Award Winning</span>
            </div>
          </div>
        </div>
        <div className="hero-right">
          <div className="img-container">
            <img src="src\assets\hero-image.png" alt="" />
          </div>
        </div>
      </div>

    </section>
  )
}

export default Hero
