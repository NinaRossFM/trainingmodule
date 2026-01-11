import React from 'react'
import './App.css'
import MainPage from './MainPage'
import ErrorBoundary from './ErrorBoundary'

function App() {
  return (
    <ErrorBoundary>
      <MainPage />
    </ErrorBoundary>
  )
}

export default App
