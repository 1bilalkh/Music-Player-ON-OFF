import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
//import App from './App.jsx'
import AudioPlayer from "./component/AudioPlayer"

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <div className="flex items-center justify-center min-h-screen">
        <div className="">
            <AudioPlayer />
        </div>
    </div>
  </StrictMode>,
)

