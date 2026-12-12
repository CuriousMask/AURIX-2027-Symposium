import React from 'react'
import ReactDOM from 'react-dom/client'
import '@fontsource-variable/unbounded/wght.css'
import '@fontsource-variable/manrope/wght.css'
import unboundedLatinFont from '@fontsource-variable/unbounded/files/unbounded-latin-wght-normal.woff2?url'
import App from './App.jsx'
import './styles/globals.css'

const fontPreload = document.createElement('link')
fontPreload.rel = 'preload'
fontPreload.as = 'font'
fontPreload.type = 'font/woff2'
fontPreload.href = unboundedLatinFont
fontPreload.crossOrigin = 'anonymous'
document.head.append(fontPreload)

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
)
