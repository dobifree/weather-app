import { useState } from 'react'
import BuscadorCiudad from './components/BuscadorCiudad'
import TarjetaClima from './components/TarjetaClima'

function App() {
  const [datos, setDatos] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)

  async function onSearch(ciudad) {
    setLoading(true)
    setError(null)

    try {
      const API_KEY = import.meta.env.VITE_WEATHER_KEY
      const url = `https://api.openweathermap.org/data/2.5/weather?q=${ciudad}&appid=${API_KEY}&units=metric&lang=es`

      const res = await fetch(url)
      if (!res.ok) throw new Error('Ciudad no encontrada')

      const json = await res.json()
      setDatos(json)
    } catch (e) {
      setError(e.message)
      setDatos(null)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-950 to-indigo-900 flex flex-col items-center justify-center px-4 py-12">
      <div className="w-full max-w-md">
        <div className="text-center mb-10">
          <h1 className="text-4xl font-bold text-white tracking-tight mb-2">
            Weather App
          </h1>
          <p className="text-blue-300 text-sm">
            Consulta el clima en tiempo real de cualquier ciudad
          </p>
        </div>

        <BuscadorCiudad onSearch={onSearch} />
        <TarjetaClima datos={datos} loading={loading} error={error} />
      </div>

      <footer className="mt-12 text-blue-400/50 text-xs">
        Powered by OpenWeatherMap API
      </footer>
    </div>
  )
}

export default App
