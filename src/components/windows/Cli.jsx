import React from 'react'
import MacWindow from './MacWindow'
import TerminalModule from 'react-console-emulator'
import "./cli.scss"


const Terminal = TerminalModule.default

const Cli = ({ windowName, setWindowsState }) => {
    const commands = {
        
        about: {
            description: 'About me',
            usage: 'about',
            fn: () => '<span class="cli-blue">I am a full-stack web developer passionate about building modern web applications with React, Node.js, and cloud technologies.</span>'
        },
        skills: {
            description: 'List technical skills',
            usage: 'skills',
            fn: () => `<span class="cli-violet">Frontend: React, Vue.js, Vanilla JS, Sass, HTML/CSS</span>
                      <span class="cli-violet">Backend: Node.js, Express</span>
                       <span class="cli-violet">Databases: MongoDB, PostgreSQL, MySQL</span>
                       <span class="cli-violet">Tools: Git, Docker, Webpack, Vite</span>
                       <span class="cli-violet">Cloud: AWS, Azure, Heroku</span>`
        },
        projects: {
            description: 'View my projects',
            usage: 'projects',
            fn: () => `<span class="cli-red">1. Portfolio Website - React + Vite
                       <span class="cli-red">2. E-commerce Platform - MERN Stack
                       <span class="cli-red">3. Task Management App - Next.js
                       <span class="cli-red">4. Real-time Chat App - Socket.io
                       <span class="cli-red">5. Data Dashboard - React + Chart.js`
        },
        experience: {
            description: 'Display work experience',
            usage: 'experience',
            fn: () => `<span class="cli-yellow">Full Stack MERN Developer @ Fortray Global Services LTD, London, UK (Jun 2025 - Present)
                       <span class="cli-yellow"> - Built scalable APIs with Node.js
                       <span class="cli-yellow"> - Developed and maintained responsive web applications using React.js and Redux, enhancing UX across devices and reducing page load times by 30%.`
        },
        contact: {
            description: 'Get contact information',
            usage: 'contact',
            fn: () => `<span class="cli-red">Email: kasodariyaravi1@gmail.com
                        <span class="cli-red">Phone: +44 7979832386
                        <span class="cli-red">Location: London, UK`
        },
        github: {
            description: 'Open GitHub profile',
            usage: 'github',
            fn: () => {
                window.open('https://github.com/ravi-kasodariya', '_blank')
                return '<span class="cli-purple">Opening GitHub...'
            }
        },
        resume: {
            description: 'Download resume',
            usage: 'resume',
            fn: () => {
                window.open('public/ravi-kasodariya-cv.pdf', '_blank')
                return '<span class="cli-purple">Downloading  resume...'
            }
        },
        social: {
            description: 'View LinkedIn',
            usage: 'social',
            fn: () => {
                window.open('https://www.linkedin.com/in/ravi-kasodariya-full-stack-mern-developer/', '_blank')
                return '<span class="cli-purple">Opening  LinkedIn...'
            } 
        },
        echo: {
            description: 'Echo a passed string',
            usage: 'echo <string>',
            fn: (...args) => args.join(' ')
        }
    }

    const welcomeMessage = `
    ╔════════════════════════════════════════╗
    ║     Welcome to My Portfolio CLI!       ║
    ╚════════════════════════════════════════╝
    
    Hello! 👋 Welcome to my interactive portfolio. You can navigate through my work experience, skills, and projects using terminal commands.
    
    Type 'help' to see all available commands, or try:
      • about     - Learn about me
      • skills    - View my technical skills
      • projects  - Check out my work
      • experience - See my career history
      • contact   - Get in touch
    
    Happy exploring! 🚀
    `

    return (
        <MacWindow windowName={windowName} setWindowsState={setWindowsState} >
            <div className="cli-window">
                <Terminal
                    commands={commands}
                    welcomeMessage={welcomeMessage}
                    promptLabel={'ravikasodariya:~$'}
                    promptLabelStyle={{ color: '#00ff00' }}
                    dangerMode={true}
                />
            </div>
        </MacWindow>
    )
}

export default Cli