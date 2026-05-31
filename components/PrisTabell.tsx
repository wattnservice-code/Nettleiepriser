'use client'

import { useState } from 'react'
import type { Nettleiepris, NettleieprisInput } from '@/types'
import { PrisForm } from './PrisForm'

interface Props {
  priser: Nettleiepris[]
  onUpdate: (id: number, data: NettleieprisInput) => Promise<void>
  onDelete: (id: number) => Promise<void>
}

export function PrisTabell({ priser, onUpdate, onDelete }: Props) {
  const [editing, setEditing] = useState<number | null>(null)

  if (priser.length === 0) {
    return (
      <p className="text-center text-gray-400 py-12">
        Ingen priser registrert ennå.
      </p>
    )
  }

  return (
    <div className="overflow-x-auto">
      <table className="min-w-full text-sm">
        <thead>
          <tr className="bg-gray-50 border-b border-gray-200">
            {[
              'Nettselskap',
              'Prisområde',
              'Fastledd\n(kr/mnd)',
              'Dag\n(øre/kWh)',
              'Natt\n(øre/kWh)',
              'Gyldig fra',
              'Gyldig til',
              'Registrert av',
              '',
            ].map((h) => (
              <th
                key={h}
                className="text-left px-4 py-3 font-medium text-gray-600 whitespace-pre-line"
              >
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {priser.map((p) =>
            editing === p.id ? (
              <tr key={p.id} className="border-b border-gray-100">
                <td colSpan={9} className="px-4 py-4 bg-blue-50">
                  <PrisForm
                    initial={p}
                    onSave={async (data) => {
                      await onUpdate(p.id, data)
                      setEditing(null)
                    }}
                    onCancel={() => setEditing(null)}
                  />
                </td>
              </tr>
            ) : (
              <tr
                key={p.id}
                className="border-b border-gray-100 hover:bg-gray-50 transition-colors"
              >
                <td className="px-4 py-3 font-medium">{p.nettselskap}</td>
                <td className="px-4 py-3">{p.prisomrade}</td>
                <td className="px-4 py-3 tabular-nums">{p.fastledd_kr_mnd.toFixed(2)}</td>
                <td className="px-4 py-3 tabular-nums">{p.energiledd_dag_ore_kwh.toFixed(2)}</td>
                <td className="px-4 py-3 tabular-nums">{p.energiledd_natt_ore_kwh.toFixed(2)}</td>
                <td className="px-4 py-3">{p.gyldig_fra}</td>
                <td className="px-4 py-3">{p.gyldig_til ?? '–'}</td>
                <td className="px-4 py-3 text-gray-500 text-xs">{p.opprettet_av}</td>
                <td className="px-4 py-3">
                  <div className="flex gap-2">
                    <button
                      onClick={() => setEditing(p.id)}
                      className="text-blue-600 hover:underline text-xs"
                    >
                      Rediger
                    </button>
                    <button
                      onClick={() => {
                        if (confirm(`Slett ${p.nettselskap}?`)) onDelete(p.id)
                      }}
                      className="text-red-500 hover:underline text-xs"
                    >
                      Slett
                    </button>
                  </div>
                </td>
              </tr>
            )
          )}
        </tbody>
      </table>
    </div>
  )
}
