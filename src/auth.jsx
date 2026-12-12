import { createContext, useContext, useEffect, useState } from 'react'
import { Navigate, Outlet } from 'react-router-dom'
import { supabase } from './lib/supabase'

const Ctx = createContext(null)
export const useAuth = () => useContext(Ctx)

export function AuthProvider({ children }) {
  const [session, setSession] = useState(undefined) // undefined = still loading
  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => setSession(data.session))
    const { data: { subscription } } =
      supabase.auth.onAuthStateChange((_e, s) => setSession(s))
    return () => subscription.unsubscribe()
  }, [])
  return <Ctx.Provider value={{ session }}>{children}</Ctx.Provider>
}

export function ProtectedRoute() {
  const { session } = useAuth()
  if (session === undefined) return <p>Loading…</p>
  return session ? <Outlet /> : <Navigate to="/login" replace />
}