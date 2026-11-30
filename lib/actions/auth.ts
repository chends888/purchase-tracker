'use server'

import { headers } from 'next/headers'
import { redirect } from 'next/navigation'
import { createClient } from '@/lib/supabase/server'
import { isSupabaseConfigured } from '@/lib/items'
import { getAppUrl } from '@/lib/stripe'

export type AuthResult = { error: string | null }

async function oauthRedirectOrigin(): Promise<string> {
  const headerStore = await headers()
  const origin = headerStore.get('origin')
  if (origin) return origin.replace(/\/$/, '')
  const referer = headerStore.get('referer')
  if (referer) {
    try {
      return new URL(referer).origin
    } catch {
      // fall through
    }
  }
  return getAppUrl()
}

export async function signUp(
  _prev: AuthResult,
  formData: FormData,
): Promise<AuthResult> {
  if (!isSupabaseConfigured()) {
    return {
      error:
        'Supabase is not configured. Copy .env.example to .env.local and add your project keys.',
    }
  }

  const email = String(formData.get('email') ?? '').trim()
  const password = String(formData.get('password') ?? '')

  if (!email || !password) {
    return { error: 'Email and password are required.' }
  }
  if (password.length < 6) {
    return { error: 'Password must be at least 6 characters.' }
  }

  const supabase = await createClient()
  const { error } = await supabase.auth.signUp({ email, password })

  if (error) {
    return { error: error.message }
  }

  redirect('/tracker')
}

export async function signIn(
  _prev: AuthResult,
  formData: FormData,
): Promise<AuthResult> {
  if (!isSupabaseConfigured()) {
    return {
      error:
        'Supabase is not configured. Copy .env.example to .env.local and add your project keys.',
    }
  }

  const email = String(formData.get('email') ?? '').trim()
  const password = String(formData.get('password') ?? '')

  if (!email || !password) {
    return { error: 'Email and password are required.' }
  }

  const supabase = await createClient()
  const { error } = await supabase.auth.signInWithPassword({ email, password })

  if (error) {
    return { error: error.message }
  }

  redirect('/tracker')
}

/** Start Google OAuth (Supabase Auth). Redirects to Google, then `/auth/callback`. */
export async function signInWithGoogle(
  _prev?: AuthResult,
  _formData?: FormData,
): Promise<AuthResult> {
  if (!isSupabaseConfigured()) {
    return {
      error:
        'Supabase is not configured. Copy .env.example to .env.local and add your project keys.',
    }
  }

  const origin = await oauthRedirectOrigin()
  const supabase = await createClient()
  const { data, error } = await supabase.auth.signInWithOAuth({
    provider: 'google',
    options: {
      redirectTo: `${origin}/auth/callback?next=/tracker`,
    },
  })

  if (error) {
    return { error: error.message }
  }

  if (!data.url) {
    return { error: 'Could not start Google sign-in. Try again.' }
  }

  redirect(data.url)
}

export async function signOut() {
  if (!isSupabaseConfigured()) {
    redirect('/login')
  }

  const supabase = await createClient()
  await supabase.auth.signOut()
  redirect('/login')
}
