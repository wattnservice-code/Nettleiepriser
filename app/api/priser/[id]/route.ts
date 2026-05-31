import { NextRequest, NextResponse } from 'next/server'
import { getServerSession } from 'next-auth'
import { authOptions } from '@/lib/auth'
import { getPool } from '@/lib/fabric'
import type { NettleieprisInput } from '@/types'

// PUT /api/priser/[id] – oppdater eksisterende rad
export async function PUT(
  req: NextRequest,
  { params }: { params: { id: string } }
) {
  const session = await getServerSession(authOptions)
  if (!session) {
    return NextResponse.json({ error: 'Ikke innlogget' }, { status: 401 })
  }

  const id = parseInt(params.id, 10)
  if (isNaN(id)) {
    return NextResponse.json({ error: 'Ugyldig id' }, { status: 400 })
  }

  const body: Partial<NettleieprisInput> = await req.json()
  const pool = await getPool()

  await pool
    .request()
    .input('id', id)
    .input('nettselskap', body.nettselskap)
    .input('prisomrade', body.prisomrade)
    .input('fastledd_kr_mnd', body.fastledd_kr_mnd)
    .input('energiledd_dag_ore_kwh', body.energiledd_dag_ore_kwh)
    .input('energiledd_natt_ore_kwh', body.energiledd_natt_ore_kwh)
    .input('gyldig_fra', body.gyldig_fra)
    .input('gyldig_til', body.gyldig_til ?? null)
    .query(`
      UPDATE dbo.nettleiepriser SET
        nettselskap              = @nettselskap,
        prisomrade               = @prisomrade,
        fastledd_kr_mnd          = @fastledd_kr_mnd,
        energiledd_dag_ore_kwh   = @energiledd_dag_ore_kwh,
        energiledd_natt_ore_kwh  = @energiledd_natt_ore_kwh,
        gyldig_fra               = @gyldig_fra,
        gyldig_til               = @gyldig_til,
        oppdatert_tidspunkt      = GETUTCDATE()
      WHERE id = @id
    `)

  return NextResponse.json({ ok: true })
}

// DELETE /api/priser/[id] – slett en rad
export async function DELETE(
  _req: NextRequest,
  { params }: { params: { id: string } }
) {
  const session = await getServerSession(authOptions)
  if (!session) {
    return NextResponse.json({ error: 'Ikke innlogget' }, { status: 401 })
  }

  const id = parseInt(params.id, 10)
  if (isNaN(id)) {
    return NextResponse.json({ error: 'Ugyldig id' }, { status: 400 })
  }

  const pool = await getPool()
  await pool.request().input('id', id).query(`
    DELETE FROM dbo.nettleiepriser WHERE id = @id
  `)

  return NextResponse.json({ ok: true })
}
