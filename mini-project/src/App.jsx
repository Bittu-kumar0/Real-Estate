import { useState } from 'react'
import './App.css'

import Button from '@mui/material/Button';
import Stack from '@mui/material/Stack';
import DeleteIcon from '@mui/icons-material/Delete';
import WeatherApp from './WeatherApp';


function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      {/* <h1>Material UI DEMO</h1>
      <Stack spacing={2} direction="row">
        <Button variant="text">Text</Button>
        <Button variant="contained">Contained</Button>
        <Button variant="outlined">Outlined</Button>
        <Button variant="contained" color="error">Contained</Button>
        <Button variant="outlined" startIcon={<DeleteIcon />}>
          Delete
        </Button>
      </Stack> */}
     <WeatherApp/>
    </>
  )
}

export default App
