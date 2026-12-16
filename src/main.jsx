import React, { useState } from 'react'
import { createRoot } from 'react-dom/client'
import { Button } from '@nuvora/components/button'
import { ThemeProvider } from '@nuvora/core'
import { ceibaTheme } from '@nuvora/theme'
import '@nuvora/core/styles.css'
import '@nuvora/theme/styles.css'
import './styles.css'

function App() {
  const [showDetails, setShowDetails] = useState(false)

  return (
    <main>
      <div className="intro">
        <p className="brand">Ceiba</p>
        <h1>Handmade kapok mattresses</h1>
        <p className="summary">Natural fiber mattresses made to fit your space.</p>
        <Button
          type="button"
          variant="primary"
          size="md"
          aria-expanded={showDetails}
          aria-controls="kapok-details"
          onClick={() => setShowDetails((visible) => !visible)}
        >
          {showDetails ? 'Hide kapok details' : 'What is kapok?'}
        </Button>
        <p className="details" id="kapok-details" hidden={!showDetails}>
          Kapok is a soft natural fiber from the seed pods of the kapok tree. Ceiba uses it as mattress filling.
        </p>
      </div>
    </main>
  )
}

createRoot(document.getElementById('root')).render(
  <ThemeProvider themeConfig={ceibaTheme}>
    <App />
  </ThemeProvider>,
)
