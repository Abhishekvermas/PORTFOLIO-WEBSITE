import React from 'react'
import './About.css'
import theme_pattern from '../../assets/theme_pattern.svg'
import profile_img from '../../assets/about_profile.svg'

const About = () => {
  return (
    <div id='about' className='about'>
     <div className="about-title">
      <h1>About me</h1>
      <img src={theme_pattern} alt=""/>
    </div>
    
    <div className="about-sections">
        <div className="about-left">
            <img src={profile_img} alt=""/>
        </div>
        <div className="about-right">
            <div className="about-para">
                <p>I am a fresher Frontend Developer with over a decade of professional expertise in the field, I have had the privilege  of collaborating with prestigious organizations, contributing to their success and growth.</p>
                <p>My passion for frontend developmentand also  in the enthusiasm and dedication I bring to each  project.</p>
            </div>
            <div className="about-skills">
            <div className="about-skill"><p>HTML & CSS</p><hr style={{Width: "50%"}}/></div>
            <div className="about-skill"><p>React JS</p><hr style={{Width: "70%"}}/></div>
            <div className="about-skill"><p>JavaScript</p><hr style={{Width: "60%"}}/></div>
            <div className="about-skill"><p>Java</p><hr style={{Width: "50%"}}/></div>

            </div>
        </div>
        </div>
        <div className="about-achievements">
            <div className="about-achievement">
                <h1>3+</h1>
                <p>PROJECTS COMPLETED</p>
            </div>
            <hr/>
            <div className="about-achievement">
                <h1>6</h1>
                <p>Months Training</p>
            </div>
        </div>
        </div>
  )
}

export default About
