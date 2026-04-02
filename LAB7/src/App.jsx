import { useState } from 'react'
import 'aframe'
import ARScene from './assets/ARScene'

function ARBox({ color }) {
  return (
    <a-scene embedded style={{ height: '60vh' }}>
      <a-box
        position="0 0 -0.8"
        color={color}
        scale="0.3 0.3 0.3"
      ></a-box>

      <a-entity camera look-controls></a-entity>
    </a-scene>
  )
}

export default function App() {
  const [clr, setClr] = useState('#4CC3D9')

  const toggle = () => {
    setClr(c => (c === '#4CC3D9' ? '#EF2D5E' : '#4CC3D9'))
  }

  return (
    <>
      <h2>Lab 7: AR + VR</h2>

      <button onClick={toggle}>Toggle Color</button>

      {/* AR */}
      <ARBox color={clr} />

      {/* VR */}
      <ARScene />
    </>
  )
}