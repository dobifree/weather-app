# 🌤️ Weather App

Una aplicación web para consultar el clima en tiempo real de cualquier ciudad del mundo, construida con React y Vite.

## ✨ Features

- 🔍 Búsqueda de clima por nombre de ciudad
- 🌡️ Temperatura actual y sensación térmica
- 💧 Humedad y velocidad del viento
- 🏳️ Bandera e identificación del país
- ⚠️ Manejo de errores (ciudad no encontrada)
- 🌀 Estado de carga con animación
- 🌙 Diseño oscuro con efecto glassmorphism

## 🛠️ Stack

| Tecnología | Uso |
|---|---|
| [React 19](https://react.dev/) | UI y manejo de estado |
| [Vite](https://vite.dev/) | Bundler y dev server |
| [Tailwind CSS](https://tailwindcss.com/) | Estilos |
| [OpenWeatherMap API](https://openweathermap.org/api) | Datos del clima |

## 🚀 Instalación y uso

### 1. Clonar el repositorio

```bash
git clone https://github.com/tu-usuario/weather-app.git
cd weather-app
```

### 2. Instalar dependencias

```bash
npm install
```

### 3. Configurar la API key

Crea un archivo `.env` en la raíz del proyecto:

```env
VITE_WEATHER_KEY=tu_api_key_aqui
```

> Puedes obtener una API key gratuita en [openweathermap.org](https://openweathermap.org/api)

### 4. Iniciar el servidor de desarrollo

```bash
npm run dev
```

La app estará disponible en `http://localhost:5173`

## 📁 Estructura del proyecto

```
weather-app/
├── public/
├── src/
│   ├── components/
│   │   ├── BuscadorCiudad.jsx   # Input de búsqueda
│   │   └── TarjetaClima.jsx     # Card con datos del clima
│   ├── App.jsx                  # Componente raíz y lógica de fetch
│   ├── main.jsx
│   └── index.css
├── .env                         # Variables de entorno (no commitear)
├── vite.config.js
└── package.json
```

## 📝 Scripts disponibles

```bash
npm run dev      # Servidor de desarrollo
npm run build    # Build de producción
npm run preview  # Preview del build
npm run lint     # Linter
```

## 📄 Licencia

MIT
