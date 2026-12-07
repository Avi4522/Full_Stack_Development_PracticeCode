import React from 'react'
import Card from './components/card'

const App = () => {
  return (
    <div className="parent">
      <Card user='Avi' age={25} />
      <Card user='Beladiya' age={25} />

    </div>
  )
}

export default App
