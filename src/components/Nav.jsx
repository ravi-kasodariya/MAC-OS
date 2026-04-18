import React from 'react'
import "./nav.scss"
import DateTime from './DateTime'

const Nav = ({ setWindowsState }) => {
  return (
    <nav>
      <div className="left">
        
        <div className="apple-icon">
          <img src="./navbar-icons/apple.svg" alt="" />
        </div>

        <div 
        onClick={() =>
          setWindowsState(prev => ({
            ...prev,
            resume: true
          }))
        }
        className="nav-item">
          <p class="pdf">Ravi Kasodariya</p>
        </div>

        <div 
        onClick={() =>
          setWindowsState(prev => ({
            ...prev,
            note: true
          }))
        }
        className="nav-item">
          <p class="file">File</p>
        </div>

        <div className="nav-item">
          <p>Window</p>
        </div>

        <div 
        onClick={() =>
          setWindowsState(prev => ({
            ...prev,
            cli: true
          }))
        }
        className="nav-item">
          <p class='terminal'>Terminal</p>
        </div>

      </div>

      <div className="right">
        <div className="nav-icon">
          <img src="./navbar-icons/wifi.svg" alt="" />
        </div>
        <div className="nav-item">
          <DateTime />
        </div>
      </div>
    </nav>
  )
}

export default Nav