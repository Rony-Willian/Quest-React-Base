import { useState } from 'react'
import './App.css';
import Text from './components/text/text'
import Button from './components/button/button'

function App() {
  return (
    <>
      <Text uppercase={true} color="red" />

      <Button />
    </>
  )
}

export default App
