'use client'

import { signIn } from 'next-auth/react'
import { useState } from 'react'

export default function LoggInnPage() {
  const [loading, setLoading] = useState(false)

  async function handleSignIn() {
    setLoading(true)
    await signIn('azure-ad', { callbackUrl: '/dashboard' })
  }

  return (
    <main className="min-h-screen flex items-center justify-center bg-gray-50">
      <div className="bg-white rounded-2xl shadow-lg p-10 w-full max-w-md text-center">
        <div className="mb-6">
          <div className="w-14 h-14 bg-blue-600 rounded-xl mx-auto mb-4 flex items-center justify-center">
            <svg className="w-8 h-8 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                d="M13 10V3L4 14h7v7l9-11h-7z" />
            </svg>
          </div>
          <h1 className="text-2xl font-bold text-gray-900">Nettleiepriser</h1>
          <p className="text-gray-500 mt-1 text-sm">Logg inn med din Microsoft-konto</p>
        </div>

        <button
          onClick={handleSignIn}
          disabled={loading}
          className="w-full flex items-center justify-center gap-3 bg-blue-600 hover:bg-blue-700
                     disabled:opacity-60 text-white font-medium py-3 px-4 rounded-xl
                     transition-colors duration-150"
        >
          <MicrosoftIcon />
          {loading ? 'Logger inn…' : 'Logg inn med Microsoft'}
        </button>

        <p className="mt-6 text-xs text-gray-400">
          Eksternkunder logger inn med sin personlige Microsoft-konto eller
          via invitasjon fra Entra B2B.
        </p>
      </div>
    </main>
  )
}

function MicrosoftIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 21 21" fill="none">
      <rect x="1" y="1" width="9" height="9" fill="#F25022" />
      <rect x="11" y="1" width="9" height="9" fill="#7FBA00" />
      <rect x="1" y="11" width="9" height="9" fill="#00A4EF" />
      <rect x="11" y="11" width="9" height="9" fill="#FFB900" />
    </svg>
  )
}
