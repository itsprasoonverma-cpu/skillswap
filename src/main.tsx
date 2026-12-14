import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'

import { App } from './App'
import './styles.css'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)

/*
  Fade out the boot screen from index.html once the app has painted. A timer,
  not requestAnimationFrame: frames are paused in a hidden tab, a timer is not.
*/
const boot = document.getElementById('boot')
if (boot) {
  window.setTimeout(() => {
    boot.classList.add('done')
    window.setTimeout(() => boot.remove(), 500)
  }, 300)
}
