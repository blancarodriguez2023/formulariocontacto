import FormularioContacto from './components/FormularioContacto'

export default function App() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-pink-100 via-rose-100 to-fuchsia-100 px-4">
      <FormularioContacto />

      {}
      <div className="hidden">
        <div className="text-pink-500 bg-pink-100 text-rose-400 bg-rose-100 text-fuchsia-500 bg-fuchsia-100"></div>
      </div>
    </div>
  )
}
