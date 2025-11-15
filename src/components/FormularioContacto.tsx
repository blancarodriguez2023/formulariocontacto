import { useState } from 'react'

export default function FormularioContacto() {
  const [nombre, setNombre] = useState('')
  const [email, setEmail] = useState('')
  const [mensaje, setMensaje] = useState('')
  const [enviado, setEnviado] = useState(false)

  const esValido = nombre && email.includes('@') && mensaje.length > 10

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (esValido) setEnviado(true)
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="w-full max-w-sm bg-white border border-pink-200 shadow-lg rounded-xl p-6 space-y-4"
    >
      <h2 className="text-2xl font-bold text-pink-600 text-center">Contáctanos</h2>

      <input
        type="text"
        placeholder="Nombre"
        value={nombre}
        onChange={(e) => setNombre(e.target.value)}
        className="w-full h-10 px-3 border border-pink-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-pink-400"
      />

      <input
        type="email"
        placeholder="Correo electrónico"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        className="w-full h-10 px-3 border border-pink-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-pink-400"
      />

      <textarea
        placeholder="Mensaje"
        value={mensaje}
        onChange={(e) => setMensaje(e.target.value)}
        className="w-full h-24 px-3 py-2 border border-pink-300 rounded-md text-sm resize-none focus:outline-none focus:ring-2 focus:ring-pink-400"
      />

      <button
        type="submit"
        disabled={!esValido}
        className={`w-full h-10 rounded-md text-sm font-semibold transition ${
          esValido
            ? 'bg-pink-500 text-white hover:bg-pink-600'
            : 'bg-gray-300 text-gray-500 cursor-not-allowed'
        }`}
      >
        Enviar
      </button>

      {enviado && (
        <p className="text-green-600 text-sm text-center">¡Mensaje enviado con éxito!</p>
      )}
    </form>
  )
}
