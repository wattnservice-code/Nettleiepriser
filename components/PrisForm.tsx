'use client'

import { useState } from 'react'
import type { Nettleiepris, NettleieprisInput } from '@/types'

interface Props {
  initial?: Nettleiepris
  onSave: (data: NettleieprisInput) => Promise<void>
  onCancel: () => void
}

const empty: NettleieprisInput = {
  nettselskap: '',
  prisomrade: '',
  fastledd_kr_mnd: 0,
  energiledd_dag_ore_kwh: 0,
  energiledd_natt_ore_kwh: 0,
  gyldig_fra: '',
  gyldig_til: null,
  opprettet_av: '',
}

export function PrisForm({ initial, onSave, onCancel }: Props) {
  const [form, setForm] = useState<NettleieprisInput>(
    initial
      ? {
          nettselskap: initial.nettselskap,
          prisomrade: initial.prisomrade,
          fastledd_kr_mnd: initial.fastledd_kr_mnd,
          energiledd_dag_ore_kwh: initial.energiledd_dag_ore_kwh,
          energiledd_natt_ore_kwh: initial.energiledd_natt_ore_kwh,
          gyldig_fra: initial.gyldig_fra,
          gyldig_til: initial.gyldig_til,
          opprettet_av: initial.opprettet_av,
        }
      : empty
  )
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState('')

  function set<K extends keyof NettleieprisInput>(key: K, value: NettleieprisInput[K]) {
    setForm((f) => ({ ...f, [key]: value }))
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setError('')
    setSaving(true)
    try {
      await onSave(form)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Noe gikk galt')
    } finally {
      setSaving(false)
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="grid grid-cols-2 gap-4">
        <Field label="Nettselskap" required>
          <input
            required
            value={form.nettselskap}
            onChange={(e) => set('nettselskap', e.target.value)}
            className={inputCls}
            placeholder="Elvia AS"
          />
        </Field>

        <Field label="Prisområde">
          <input
            value={form.prisomrade}
            onChange={(e) => set('prisomrade', e.target.value)}
            className={inputCls}
            placeholder="NO1"
          />
        </Field>

        <Field label="Fastledd (kr/mnd)">
          <input
            type="number"
            step="0.01"
            min="0"
            value={form.fastledd_kr_mnd}
            onChange={(e) => set('fastledd_kr_mnd', parseFloat(e.target.value))}
            className={inputCls}
          />
        </Field>

        <Field label="Energiledd dag (øre/kWh)">
          <input
            type="number"
            step="0.01"
            min="0"
            value={form.energiledd_dag_ore_kwh}
            onChange={(e) => set('energiledd_dag_ore_kwh', parseFloat(e.target.value))}
            className={inputCls}
          />
        </Field>

        <Field label="Energiledd natt (øre/kWh)">
          <input
            type="number"
            step="0.01"
            min="0"
            value={form.energiledd_natt_ore_kwh}
            onChange={(e) => set('energiledd_natt_ore_kwh', parseFloat(e.target.value))}
            className={inputCls}
          />
        </Field>

        <Field label="Gyldig fra" required>
          <input
            required
            type="date"
            value={form.gyldig_fra}
            onChange={(e) => set('gyldig_fra', e.target.value)}
            className={inputCls}
          />
        </Field>

        <Field label="Gyldig til (valgfri)">
          <input
            type="date"
            value={form.gyldig_til ?? ''}
            onChange={(e) => set('gyldig_til', e.target.value || null)}
            className={inputCls}
          />
        </Field>
      </div>

      {error && <p className="text-red-600 text-sm">{error}</p>}

      <div className="flex gap-3 justify-end pt-2">
        <button
          type="button"
          onClick={onCancel}
          className="px-4 py-2 rounded-lg border border-gray-300 text-sm hover:bg-gray-50 transition-colors"
        >
          Avbryt
        </button>
        <button
          type="submit"
          disabled={saving}
          className="px-4 py-2 rounded-lg bg-blue-600 text-white text-sm font-medium
                     hover:bg-blue-700 disabled:opacity-60 transition-colors"
        >
          {saving ? 'Lagrer…' : initial ? 'Oppdater' : 'Lagre'}
        </button>
      </div>
    </form>
  )
}

function Field({
  label,
  required,
  children,
}: {
  label: string
  required?: boolean
  children: React.ReactNode
}) {
  return (
    <label className="flex flex-col gap-1">
      <span className="text-sm font-medium text-gray-700">
        {label}
        {required && <span className="text-red-500 ml-0.5">*</span>}
      </span>
      {children}
    </label>
  )
}

const inputCls =
  'border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500'
