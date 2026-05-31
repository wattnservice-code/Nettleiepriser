'use client'

import { useEffect, useState } from 'react'
import { useSession } from 'next-auth/react'
import { redirect } from 'next/navigation'
import { Navbar } from '@/components/Navbar'
import { PrisForm } from '@/components/PrisForm'
import { PrisTabell } from '@/components/PrisTabell'
import type { Nettleiepris, NettleieprisInput } from '@/types'

export default function DashboardPage() {
  const { data: session, status } = useSession()
  const [priser, setPriser] = useState<Nettleiepris[]>([])
  const [loading, setLoading] = useState(true)
  const [showForm, setShowForm] = useState(false)
  const [error, setError] = useState('')

  if (status === 'unauthenticated') {
    redirect('/logg-inn')
  }

  useEffect(() => {
    if (status === 'authenticated') {
      fetchPriser()
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [status])

  async function fetchPriser() {
    setLoading(true)
    setError('')
    try {
      const res = await fetch('/api/priser')
      if (!res.ok) throw new Error('Kunne ikke hente priser')
      setPriser(await res.json())
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Feil ved henting av data')
    } finally {
      setLoading(false)
    }
  }

  async function handleCreate(data: NettleieprisInput) {
    const res = await fetch('/api/priser', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    })
    if (!res.ok) {
      const body = await res.json()
      throw new Error(body.error ?? 'Feil ved lagring')
    }
    setShowForm(false)
    await fetchPriser()
  }

  async function handleUpdate(id: number, data: NettleieprisInput) {
    const res = await fetch(`/api/priser/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    })
    if (!res.ok) {
      const body = await res.json()
      throw new Error(body.error ?? 'Feil ved oppdatering')
    }
    await fetchPriser()
  }

  async function handleDelete(id: number) {
    const res = await fetch(`/api/priser/${id}`, { method: 'DELETE' })
    if (!res.ok) {
      alert('Feil ved sletting')
      return
    }
    await fetchPriser()
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />

      <main className="flex-1 max-w-6xl mx-auto w-full px-6 py-8">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-xl font-bold text-gray-900">Nettleiepriser</h1>
            <p className="text-sm text-gray-500 mt-0.5">
              Hei, {session?.user?.name ?? 'bruker'}
            </p>
          </div>

          <button
            onClick={() => setShowForm((v) => !v)}
            className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white
                       text-sm font-medium px-4 py-2.5 rounded-xl transition-colors"
          >
            <span className="text-lg leading-none">+</span>
            Ny pris
          </button>
        </div>

        {showForm && (
          <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-6 mb-6">
            <h2 className="font-semibold text-gray-800 mb-4">Registrer ny nettleiepris</h2>
            <PrisForm onSave={handleCreate} onCancel={() => setShowForm(false)} />
          </div>
        )}

        <div className="bg-white rounded-2xl border border-gray-200 shadow-sm">
          {loading ? (
            <div className="py-16 text-center text-gray-400">Laster data…</div>
          ) : error ? (
            <div className="py-16 text-center">
              <p className="text-red-500 mb-3">{error}</p>
              <button
                onClick={fetchPriser}
                className="text-sm text-blue-600 hover:underline"
              >
                Prøv igjen
              </button>
            </div>
          ) : (
            <PrisTabell
              priser={priser}
              onUpdate={handleUpdate}
              onDelete={handleDelete}
            />
          )}
        </div>
      </main>
    </div>
  )
}
