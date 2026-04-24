import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { Etapa } from './Components/Etapa.jsx'
import exemplos from './Components/exemplos.json'
import './Components/Styles.css'

function App() {
  return (
    <ul>
      {exemplos.map((exemplo, index) => (
        <Etapa
          key={index}
          estado={exemplo.estado}
          titulo={exemplo.titulo}
          info={exemplo.info}
          tempo={exemplo.tempo}
        />
      ))}
    </ul>
  )
}

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
