import React from 'react'
import MacWindow from './MacWindow'
import './resume.scss'

const Resume = ({windowName, setwindowsState}) => {
  return (
    <MacWindow windowName={windowName}  setwindowsState={setwindowsState}>
      <div className="resume-window">
        <embed src="/ADIT_AI_Devang_Patel.pdf" frameborder="0"></embed>
      </div>
    </MacWindow>
  )
}

export default Resume
