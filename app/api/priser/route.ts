import { NextRequest, NextResponse } from 'next/server'
import { getServerSession } from 'next-auth'
import { authOptions } from '@/lib/auth'
import { getPool } from '@/lib/fabric'
import type { NettleieprisInput } from '@/types'

// GET /api/priser – hent alle nettleiepriser
export async function GET() {
  const session = await getServerSession(authOptions)
  if (!session) {
    return NextResponse.json({ error: 'Ikke innlogget' }, { status: 401 })
  }

  const pool = await getPool()
  const result = await pool.request().query(`
    SELECT
      id, nettselskap, prisomrade,
      fastledd_kr_mnd, energiledd_dag_ore_kwh, energiledd_natt_ore_kwh,
      CONVERT(varchar, gyldig_fra, 23)       AS gyldig_fra,
      CONVERT(varchar, gyldig_til, 23)       AS gyldig_til,
      opprettet_av,
      CONVERT(varchar, opprettet_tidspunkt, 126) AS opprettet_tidspunkt,
      CONVERT(varchar, oppdatert_tidspunkt, 126) AS oppdatert_tidspunkt
    FROM dbo.nettleiepriser
    ORDER BY nettselskap, gyldig_fra DESC
  `)

  return NextResponse.json(result.recordset)
}

// POST /api/priser – opprett ny nettleiepris
export async function POST(req: NextRequest) {
  const session = await getServerSession(authOptions)
  if (!session?.user?.email) {
    return NextResponse.json({ error: 'Ikke innlogget' }, { status: 401 })
  }

  const body: NettleieprisInput = await req.json()
  const {
    nettselskap,
    prisomrade,
    fastledd_kr_mnd,
    energiledd_dag_ore_kwh,
    energiledd_natt_ore_kwh,
    gyldig_fra,
    gyldig_til,
  } = body

  if (!nettselskap || !prisomrade || !gyldig_fra) {
    return NextResponse.json({ error: 'Mangler påkrevde felt' }, { status: 400 })
  }

  const pool = await getPool()
  const result = await pool
    .request()
    .input('nettselskap', nettselskap)
    .input('prisomrade', prisomrade)
    .input('fastledd_kr_mnd', fastledd_kr_mnd)
    .input('energiledd_dag_ore_kwh', energiledd_dag_ore_kwh)
    .input('energiledd_natt_ore_kwh', energiledd_natt_ore_kwh)
    .input('gyldig_fra', gyldig_fra)
    .input('gyldig_til', gyldig_til ?? null)
    .input('opprettet_av', session.user.email)
    .query(`
      INSERT INTO dbo.nettleiepriser
        (nettselskap, prisomrade, fastledd_kr_mnd, energiledd_dag_ore_kwh,
         energiledd_natt_ore_kwh, gyldig_fra, gyldig_til,
         opprettet_av, opprettet_tidspunkt, oppdatert_tidspunkt)
      OUTPUT INSERTED.id
      VALUES
        (@nettselskap, @prisomrade, @fastledd_kr_mnd, @energiledd_dag_ore_kwh,
         @energiledd_natt_ore_kwh, @gyldig_fra, @gyldig_til,
         @opprettet_av, GETUTCDATE(), GETUTCDATE())
    `)

  return NextResponse.json({ id: result.recordset[0].id }, { status: 201 })
}
