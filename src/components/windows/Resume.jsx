import React from 'react'
import MacWindow from './MacWindow'
import './resume.scss'

const Resume = ({setWindowsState, windowName}) => {
  return (
    <MacWindow windowName={windowName} setWindowsState={setWindowsState} >
        <div className="resume-window">
            <embed src="/ravi-kasodariya-cv.pdf" frameBorder="0"></embed>
        </div>
    </MacWindow>
  )
}

export default Resume