import { useState, useRef } from "react"
import { useNavigate } from "react-router-dom"
import { BASE_URL } from "@/config/api"

function LoadingModal({ open }: { open: boolean }) {
  const ref = useRef<HTMLDialogElement>(null)

  if (open) ref.current?.showModal()
  else ref.current?.close()

  return (
    <dialog ref={ref} className="m-auto bg-transparent outline-0 backdrop:bg-black/50">
      <div className="bg-white rounded-lg p-8 flex flex-col items-center gap-4 shadow-lg">
        <div className="w-10 h-10 border-4 border-indigo-600 border-t-transparent rounded-full animate-spin" />
        <span className="text-sm text-gray-500">Carregando...</span>
      </div>
    </dialog>
  )
}

export default function Login() {
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [modalMessage, setModalMessage] = useState("")
  const [loading, setLoading] = useState(false)
  const dialogRef = useRef<HTMLDialogElement>(null)
  const navigate = useNavigate()

  function openModal(message: string) {
    setModalMessage(message)
    dialogRef.current?.showModal()
  }

  function closeModal() {
    dialogRef.current?.close()
  }

  async function handleLogin() {
    setLoading(true)
    try {
      await new Promise(resolve => setTimeout(resolve, 2000))
      const response = await fetch(`${BASE_URL}/api/auth/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password })
      })

      if (response.ok) {
        const data = await response.json()
        localStorage.setItem("token", data.token)
        navigate("/home")
      } else {
        openModal("Email ou senha inválidos.")
      }
    } catch {
      openModal("Erro ao conectar com o servidor. Tente novamente.")
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center">

      <LoadingModal open={loading} />

      {/* Modal de erro */}
      <dialog
        ref={dialogRef}
        aria-labelledby="modalTitle"
        aria-describedby="modalDescription"
        className="m-auto bg-transparent backdrop:bg-black/50"
      >
        <div className="flex flex-col gap-4">2
          <h2 id="modalTitle" className="text-xl font-bold text-gray-900 sm:text-2xl">
            Erro
          </h2>
          <p id="modalDescription" className="text-pretty text-gray-700">
            {modalMessage}
          </p>
          <div className="flex justify-end gap-2">
            <button
              type="button"
              onClick={closeModal}
              className="rounded bg-indigo-600 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-indigo-700 focus:ring-2 focus:ring-indigo-600 focus:ring-offset-2 focus:ring-offset-white focus:outline-none"
            >
              Fechar
            </button>
          </div>
        </div>
      </dialog>

      {/* Form */}
      <div className="bg-white p-8 rounded-xl shadow-md w-full max-w-sm flex flex-col gap-4">
        <h2 className="text-2xl font-bold text-center text-gray-800">Login</h2>

        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={e => setEmail(e.target.value)}
          className="border border-gray-300 rounded-lg px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
        />

        <input
          type="password"
          placeholder="Senha"
          value={password}
          onChange={e => setPassword(e.target.value)}
          className="border border-gray-300 rounded-lg px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
        />

        <button
          onClick={handleLogin}
          disabled={loading}
          className="bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-2 rounded-lg transition disabled:opacity-50 cursor-pointer"
        >
          Entrar
        </button>
      </div>
    </div>
  )
}