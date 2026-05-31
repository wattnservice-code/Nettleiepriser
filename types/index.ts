export interface Nettleiepris {
  id: number
  nettselskap: string
  prisomrade: string
  fastledd_kr_mnd: number
  energiledd_dag_ore_kwh: number
  energiledd_natt_ore_kwh: number
  gyldig_fra: string
  gyldig_til: string | null
  opprettet_av: string
  opprettet_tidspunkt: string
  oppdatert_tidspunkt: string
}

export type NettleieprisInput = Omit<
  Nettleiepris,
  'id' | 'opprettet_tidspunkt' | 'oppdatert_tidspunkt'
>
