export default function TarjetaClima({ datos, loading, error }) {
  if (loading) {
    return (
      <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl p-8 text-center shadow-xl">
        <div className="w-10 h-10 border-4 border-blue-400 border-t-transparent rounded-full animate-spin mx-auto mb-3" />
        <p className="text-blue-300 text-sm">Obteniendo clima...</p>
      </div>
    )
  }

  if (error) {
    return (
      <div className="bg-red-500/10 backdrop-blur-md border border-red-400/30 rounded-2xl p-8 text-center shadow-xl">
        <span className="text-3xl mb-3 block">⚠️</span>
        <p className="text-red-300 font-medium">{error}</p>
        <p className="text-red-400/60 text-sm mt-1">Verifica el nombre de la ciudad</p>
      </div>
    )
  }

  if (!datos) {
    return (
      <div className="bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl p-10 text-center shadow-xl">
        <span className="text-5xl mb-4 block">🌍</span>
        <p className="text-blue-300/80 font-medium">Busca una ciudad para ver el clima</p>
        <p className="text-blue-400/40 text-sm mt-1">Ej: Lima, Madrid, Tokyo...</p>
      </div>
    )
  }

  const { name, main, weather, wind, sys } = datos
  const icon = `https://openweathermap.org/img/wn/${weather[0].icon}@2x.png`
  const tempRounded = Math.round(main.temp)
  const feelsLike = Math.round(main.feels_like)

  return (
    <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl p-6 shadow-2xl shadow-black/30">
      <div className="flex items-start justify-between mb-4">
        <div>
          <h2 className="text-2xl font-bold text-white leading-tight">
            {name}
          </h2>
          <p className="text-blue-300 text-sm capitalize mt-0.5">
            {sys?.country && (
              <span className="mr-1">{countryFlag(sys.country)}</span>
            )}
            {weather[0].description}
          </p>
        </div>
        <img src={icon} alt={weather[0].description} className="w-16 h-16 -mt-2 drop-shadow-lg" />
      </div>

      <div className="flex items-end gap-3 mb-6">
        <span className="text-7xl font-thin text-white leading-none">
          {tempRounded}°
        </span>
        <span className="text-blue-300/70 text-lg mb-2">C</span>
      </div>

      <div className="grid grid-cols-3 gap-3">
        <StatCard label="Sensacion" value={`${feelsLike}°C`} icon="🌡️" />
        <StatCard label="Humedad" value={`${main.humidity}%`} icon="💧" />
        <StatCard label="Viento" value={`${Math.round(wind.speed)} m/s`} icon="💨" />
      </div>
    </div>
  )
}

function StatCard({ label, value, icon }) {
  return (
    <div className="bg-white/5 border border-white/10 rounded-xl p-3 text-center">
      <span className="text-xl block mb-1">{icon}</span>
      <p className="text-white font-semibold text-sm">{value}</p>
      <p className="text-blue-400/60 text-xs mt-0.5">{label}</p>
    </div>
  )
}

function countryFlag(countryCode) {
  return countryCode
    .toUpperCase()
    .replace(/./g, c => String.fromCodePoint(127397 + c.charCodeAt(0)))
}
