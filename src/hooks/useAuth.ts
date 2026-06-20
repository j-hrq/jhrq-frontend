import { useNavigate } from "react-router-dom"

export function useAuth() {
  const navigate = useNavigate()

  function logout() {
    localStorage.removeItem("token")
    navigate("/")
  }

  return { logout }
}