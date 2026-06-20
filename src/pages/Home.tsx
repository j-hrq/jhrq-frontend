import { NavigationMenuDemo } from "@/components/NavigationMenuDemo"

export default function Home() {

  return (
    <div>
      <NavigationMenuDemo />
      <div className="min-h-screen flex flex-col items-center justify-center gap-4">
        <h1 className="text-4xl font-bold text-gray-800">Olá mundo! 👋</h1>
        <p className="text-gray-500">Você está autenticado.</p>
      </div>
    </div>
  )
}