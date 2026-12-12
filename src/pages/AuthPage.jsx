import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { supabase } from '../lib/supabase'

export default function AuthPage({ mode }) {
  const isSignup = mode === 'signup'
  const nav = useNavigate()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)

  async function submit(e) {
    e.preventDefault()
    setError('')
    if (!email.trim() || !password) return setError('Email and password are required.')
    if (isSignup && password.length < 6) return setError('Password must be at least 6 characters.')
    setBusy(true)
    const fn = isSignup ? supabase.auth.signUp : supabase.auth.signInWithPassword
    const { data, error } = await fn.call(supabase.auth, { email: email.trim(), password })
    setBusy(false)
    if (error) {
      setError(/already registered/i.test(error.message)
        ? 'An account with this email already exists.'
        : /invalid login/i.test(error.message)
        ? 'Wrong email or password.'
        : error.message)
      return
    }
    // some configs return a fake user with no identities for duplicates
    if (isSignup && data.user && data.user.identities?.length === 0)
      return setError('An account with this email already exists.')
    nav('/')
  }

  return (
    <main className="auth">
      <h1>{isSignup ? 'Create account' : 'Log in'}</h1>
      <form onSubmit={submit} noValidate>
        <label>Email <input type="email" value={email} onChange={e => setEmail(e.target.value)} autoComplete="email" /></label>
        <label>Password <input type="password" value={password} onChange={e => setPassword(e.target.value)} autoComplete={isSignup ? 'new-password' : 'current-password'} /></label>
        {error && <p role="alert" className="error">{error}</p>}
        <button disabled={busy}>{busy ? 'Please wait…' : isSignup ? 'Sign up' : 'Log in'}</button>
      </form>
      <p>{isSignup ? <>Have an account? <Link to="/login">Log in</Link></> : <>New here? <Link to="/signup">Sign up</Link></>}</p>
    </main>
  )
}