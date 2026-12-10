import { createRoot } from 'react-dom/client'
import '@fontsource/baloo-da-2/600.css'
import '@fontsource/baloo-da-2/800.css'
import '@fontsource/hind-siliguri/400.css'
import '@fontsource/hind-siliguri/500.css'
import '@fontsource/hind-siliguri/600.css'
import '@fontsource/hind-siliguri/700.css'
import './styles/global.css'
import App from './App'

createRoot(document.getElementById('root') as HTMLElement).render(<App />)
