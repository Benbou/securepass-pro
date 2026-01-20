import { useAuth } from '@/hooks/useAuth'
import { LandingPage } from '@/components/LandingPage'
import { Dashboard } from '@/components/Dashboard'
import { Spinner } from '@/components/ui/spinner'

function App() {
  const { user, loading, login, logout } = useAuth()

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <div className="flex flex-col items-center gap-4">
          <Spinner size="lg" />
          <p className="text-muted-foreground">Loading SecurePass Pro...</p>
        </div>
      </div>
    )
  }

  if (!user) {
    return <LandingPage onLogin={login} />
  }

  return <Dashboard user={user} onLogout={logout} />
}

export default App
