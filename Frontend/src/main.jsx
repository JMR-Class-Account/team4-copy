import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { MantineProvider } from '@mantine/core'
import { BrowserRouter } from 'react-router'
import '@mantine/core/styles.css'
import App from './App.jsx'
import { AuthProvider } from './auth/AuthContext.jsx'
import { theme, cssVariablesResolver } from './theme.js'
import { GridBackground } from './components/GridBackground.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <MantineProvider
      theme={theme}
      cssVariablesResolver={cssVariablesResolver}
      defaultColorScheme="dark"
    >
      <GridBackground />
      <BrowserRouter>
        <AuthProvider><App /></AuthProvider>
      </BrowserRouter>
    </MantineProvider>
  </StrictMode>,
)