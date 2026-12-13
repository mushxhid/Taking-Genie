// FILE: src/main.jsx
// PURPOSE: The starting point of the React app.
//          It loads the CSS files and shows the <App /> component inside <div id="root">.

import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import 'bootstrap/dist/css/bootstrap.min.css'
import 'bootstrap-icons/font/bootstrap-icons.css'
// Font files are inside node_modules, so the app works without internet.
import '@fontsource/ibm-plex-sans/400.css'
import '@fontsource/ibm-plex-sans/500.css'
import '@fontsource/ibm-plex-sans/600.css'
import './styles/theme.css'
import App from './App.jsx'

const rootElement = document.getElementById('root')

createRoot(rootElement).render(
  <BrowserRouter>
    <App />
  </BrowserRouter>
)
