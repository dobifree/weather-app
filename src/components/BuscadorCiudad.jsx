import { useState } from 'react'

export default function BuscadorCiudad({ onSearch }) {
  const [searchtext, setTexto] = useState('')

  function searchCity(e) {
    e.preventDefault()
    if (!searchtext.trim()) return
    onSearch(searchtext)
    setTexto('')
  }

  return (
    <form onSubmit={searchCity} className="flex gap-2 mb-8">
      <input
        value={searchtext}
        onChange={e => setTexto(e.target.value)}
        placeholder="Buscar ciudad..."
        className="flex-1 bg-white/10 text-white placeholder-blue-300/60 border border-white/20 rounded-xl px-4 py-3 text-sm outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-400/30 transition-all backdrop-blur-sm"
      />
      <button
        type="submit"
        className="bg-blue-500 hover:bg-blue-400 active:scale-95 text-white font-semibold px-5 py-3 rounded-xl text-sm transition-all duration-150 shadow-lg shadow-blue-500/30 cursor-pointer"
      >
        Buscar
      </button>
    </form>
  )
}
