'use client'

import { useActionState, type CSSProperties } from 'react'
import Link from 'next/link'
import { signInWithGoogle, type AuthResult } from '@/lib/actions/auth'

const initial: AuthResult = { error: null }

const fieldStyle: CSSProperties = {
  width: '100%',
  border: '1.5px solid #EDE9E0',
  borderRadius: 10,
  padding: '12px 14px',
  fontSize: 14,
  fontFamily: "'Manrope', sans-serif",
  color: '#1A1208',
  outline: 'none',
  boxSizing: 'border-box',
  background: '#FAFAF8',
}

const labelStyle: CSSProperties = {
  display: 'block',
  fontFamily: "'IBM Plex Mono', monospace",
  fontSize: 11,
  color: '#888',
  letterSpacing: 0.5,
  marginBottom: 6,
  textTransform: 'uppercase',
}

function GoogleIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 48 48" aria-hidden="true">
      <path
        fill="#FFC107"
        d="M43.6 20.5H42V20H24v8h11.3C33.7 32.9 29.3 36 24 36c-6.6 0-12-5.4-12-12s5.4-12 12-12c3.1 0 5.8 1.2 8 3.1l5.7-5.7C34.2 6.1 29.4 4 24 4 12.9 4 4 12.9 4 24s8.9 20 20 20 20-8.9 20-20c0-1.3-.1-2.5-.4-3.5z"
      />
      <path
        fill="#FF3D00"
        d="M6.3 14.7l6.6 4.8C14.7 16.2 19 13 24 13c3.1 0 5.8 1.2 8 3.1l5.7-5.7C34.2 6.1 29.4 4 24 4 16.3 4 9.7 8.3 6.3 14.7z"
      />
      <path
        fill="#4CAF50"
        d="M24 44c5.2 0 9.9-2 13.4-5.2l-6.2-5.2C29.2 35.3 26.7 36 24 36c-5.2 0-9.6-3.3-11.3-7.9l-6.5 5C9.6 39.6 16.2 44 24 44z"
      />
      <path
        fill="#1976D2"
        d="M43.6 20.5H42V20H24v8h11.3c-1.1 3.1-3.5 5.5-6.5 6.9l.1.1 6.2 5.2C37.8 38.3 44 33 44 24c0-1.3-.1-2.5-.4-3.5z"
      />
    </svg>
  )
}

export function AuthForm({
  mode,
  action,
  configured,
}: {
  mode: 'login' | 'signup'
  action: (prev: AuthResult, formData: FormData) => Promise<AuthResult>
  configured: boolean
}) {
  const [state, formAction, pending] = useActionState(action, initial)
  const [googleState, googleFormAction, googlePending] = useActionState(
    signInWithGoogle,
    initial,
  )
  const isLogin = mode === 'login'
  const busy = pending || googlePending
  const displayError = googleState.error ?? state.error

  return (
    <div
      style={{
        minHeight: '100vh',
        background: '#FAF8F4',
        fontFamily: "'Manrope', sans-serif",
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: 24,
      }}
    >
      <div
        style={{
          width: '100%',
          maxWidth: 420,
          background: '#fff',
          borderRadius: 20,
          padding: '36px 32px',
          border: '1px solid #F0EDE8',
          boxShadow: '0 8px 32px rgba(0,0,0,0.06)',
        }}
      >
        <div
          style={{
            fontFamily: "'Outfit', sans-serif",
            fontSize: 28,
            fontWeight: 900,
            color: '#F5A623',
            letterSpacing: -0.5,
            marginBottom: 4,
          }}
        >
          Itemize
        </div>
        <div
          style={{
            fontFamily: "'IBM Plex Mono', monospace",
            fontSize: 12,
            color: '#999',
            marginBottom: 28,
          }}
        >
          {isLogin ? 'Sign in to your account' : 'Create a free account'}
        </div>

        {!configured && (
          <div
            style={{
              background: '#FFF5F5',
              border: '1.5px solid #FBDADA',
              borderRadius: 12,
              padding: '12px 14px',
              marginBottom: 20,
              fontFamily: "'Manrope', sans-serif",
              fontSize: 13,
              color: '#A04040',
              lineHeight: 1.45,
            }}
          >
            Supabase env vars are missing. Copy{' '}
            <code style={{ fontFamily: "'IBM Plex Mono', monospace", fontSize: 12 }}>
              .env.example
            </code>{' '}
            to{' '}
            <code style={{ fontFamily: "'IBM Plex Mono', monospace", fontSize: 12 }}>
              .env.local
            </code>{' '}
            and add your project URL + anon key, then restart{' '}
            <code style={{ fontFamily: "'IBM Plex Mono', monospace", fontSize: 12 }}>
              npm run dev
            </code>
            .
          </div>
        )}

        <form action={googleFormAction} style={{ marginBottom: 18 }}>
          <button
            type="submit"
            disabled={!configured || busy}
            style={{
              width: '100%',
              padding: '12px 0',
              borderRadius: 12,
              border: '1.5px solid #E5E0D8',
              background: '#fff',
              fontFamily: "'Manrope', sans-serif",
              fontSize: 14,
              color: '#1A1208',
              cursor: !configured || busy ? 'not-allowed' : 'pointer',
              fontWeight: 600,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: 10,
              opacity: !configured || busy ? 0.65 : 1,
            }}
          >
            <GoogleIcon />
            {googlePending ? 'Redirecting…' : 'Continue with Google'}
          </button>
        </form>

        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 12,
            marginBottom: 18,
          }}
        >
          <div style={{ flex: 1, height: 1, background: '#EDE9E0' }} />
          <span
            style={{
              fontFamily: "'IBM Plex Mono', monospace",
              fontSize: 11,
              color: '#AAA',
              textTransform: 'uppercase',
              letterSpacing: 0.5,
            }}
          >
            or email
          </span>
          <div style={{ flex: 1, height: 1, background: '#EDE9E0' }} />
        </div>

        <form action={formAction}>
          <div style={{ marginBottom: 16 }}>
            <label style={labelStyle} htmlFor="email">
              Email
            </label>
            <input
              id="email"
              name="email"
              type="email"
              required
              autoComplete="email"
              disabled={!configured || busy}
              style={fieldStyle}
            />
          </div>
          <div style={{ marginBottom: 20 }}>
            <label style={labelStyle} htmlFor="password">
              Password
            </label>
            <input
              id="password"
              name="password"
              type="password"
              required
              minLength={6}
              autoComplete={isLogin ? 'current-password' : 'new-password'}
              disabled={!configured || busy}
              style={fieldStyle}
            />
          </div>

          {displayError && (
            <div
              style={{
                background: '#FFF5F5',
                border: '1.5px solid #FBDADA',
                borderRadius: 10,
                padding: '10px 12px',
                marginBottom: 16,
                fontSize: 13,
                color: '#E05050',
              }}
            >
              {displayError}
            </div>
          )}

          <button
            type="submit"
            disabled={!configured || busy}
            style={{
              width: '100%',
              padding: '13px 0',
              borderRadius: 12,
              border: 'none',
              background:
                !configured || busy
                  ? '#E8DFD0'
                  : 'linear-gradient(135deg, #F5A623 0%, #E8851A 100%)',
              fontFamily: "'IBM Plex Mono', monospace",
              fontSize: 13,
              color: '#fff',
              cursor: !configured || busy ? 'not-allowed' : 'pointer',
              fontWeight: 700,
              boxShadow:
                !configured || busy
                  ? 'none'
                  : '0 4px 12px rgba(245,166,35,0.35)',
            }}
          >
            {pending
              ? isLogin
                ? 'Signing in…'
                : 'Creating account…'
              : isLogin
                ? 'Sign in'
                : 'Sign up'}
          </button>
        </form>

        <div
          style={{
            marginTop: 20,
            textAlign: 'center',
            fontSize: 13,
            color: '#888',
            fontFamily: "'Manrope', sans-serif",
          }}
        >
          {isLogin ? (
            <>
              No account?{' '}
              <Link href="/signup" style={{ color: '#B07800', fontWeight: 600 }}>
                Sign up
              </Link>
            </>
          ) : (
            <>
              Already have an account?{' '}
              <Link href="/login" style={{ color: '#B07800', fontWeight: 600 }}>
                Sign in
              </Link>
            </>
          )}
        </div>
      </div>
    </div>
  )
}
