'use client'

import { signOut, useSession } from 'next-auth/react'

export function Navbar() {
  const { data: session } = useSession()

  return (
    <header className="bg-white border-b border-gray-200 px-6 py-3 flex items-center justify-between">
      <div className="flex items-center gap-2">
        <div className="w-7 h-7 bg-blue-600 rounded-lg flex items-center justify-center">
          <svg className="w-4 h-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
              d="M13 10V3L4 14h7v7l9-11h-7z" />
          </svg>
        </div>
        <span className="font-semibold text-gray-900">Nettleiepriser</span>
      </div>

      <div className="flex items-center gap-4">
        {session?.user?.name && (
          <span className="text-sm text-gray-600">{session.user.name}</span>
        )}
        <button
          onClick={() => signOut({ callbackUrl: '/logg-inn' })}
          className="text-sm text-gray-500 hover:text-gray-800 transition-colors"
        >
          Logg ut
        </button>
      </div>
    </header>
  )
}
