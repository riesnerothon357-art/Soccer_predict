import { writeFileSync } from 'fs'

const matches = [
  ['A', 'mexico', 'south_africa', '2026-06-11', '13:00', 'America/Mexico_City', 'city_mexico_city', 'mexico'],
  ['A', 'korea', 'czech', '2026-06-11', '20:00', 'America/Mexico_City', 'city_guadalajara', 'mexico'],
  ['B', 'canada', 'bosnia', '2026-06-12', '15:00', 'America/Toronto', 'city_toronto', 'canada'],
  ['D', 'usa', 'paraguay', '2026-06-12', '18:00', 'America/Los_Angeles', 'city_los_angeles', 'usa'],
  ['C', 'haiti', 'scotland', '2026-06-13', '21:00', 'America/New_York', 'city_boston', 'usa'],
  ['D', 'australia', 'turkey', '2026-06-12', '21:00', 'America/Vancouver', 'city_vancouver', 'canada'],
  ['C', 'brazil', 'morocco', '2026-06-13', '21:00', 'America/New_York', 'city_new_york', 'usa'],
  ['B', 'qatar', 'switzerland', '2026-06-13', '12:00', 'America/Los_Angeles', 'city_san_francisco', 'usa'],
  ['E', 'ivory_coast', 'ecuador', '2026-06-14', '19:00', 'America/New_York', 'city_philadelphia', 'usa'],
  ['E', 'germany', 'curacao', '2026-06-14', '12:00', 'America/Chicago', 'city_houston', 'usa'],
  ['F', 'netherlands', 'japan', '2026-06-14', '15:00', 'America/Chicago', 'city_dallas', 'usa'],
  ['F', 'sweden', 'tunisia', '2026-06-14', '20:00', 'America/Monterrey', 'city_monterrey', 'mexico'],
  ['H', 'saudi_arabia', 'uruguay', '2026-06-15', '18:00', 'America/New_York', 'city_miami', 'usa'],
  ['H', 'spain', 'cape_verde', '2026-06-15', '12:00', 'America/New_York', 'city_atlanta', 'usa'],
  ['G', 'iran', 'new_zealand', '2026-06-15', '18:00', 'America/Los_Angeles', 'city_los_angeles', 'usa'],
  ['G', 'belgium', 'egypt', '2026-06-15', '12:00', 'America/Los_Angeles', 'city_seattle', 'usa'],
  ['I', 'france', 'senegal', '2026-06-16', '15:00', 'America/New_York', 'city_new_york', 'usa'],
  ['I', 'iraq', 'norway', '2026-06-16', '18:00', 'America/New_York', 'city_boston', 'usa'],
  ['J', 'argentina', 'algeria', '2026-06-16', '20:00', 'America/Chicago', 'city_kansas_city', 'usa'],
  ['J', 'austria', 'jordan', '2026-06-15', '21:00', 'America/Los_Angeles', 'city_san_francisco', 'usa'],
  ['L', 'ghana', 'panama', '2026-06-17', '19:00', 'America/Toronto', 'city_toronto', 'canada'],
  ['L', 'england', 'croatia', '2026-06-17', '15:00', 'America/Chicago', 'city_dallas', 'usa'],
  ['K', 'portugal', 'congo_dr', '2026-06-17', '12:00', 'America/Chicago', 'city_houston', 'usa'],
  ['K', 'uzbekistan', 'colombia', '2026-06-17', '20:00', 'America/Mexico_City', 'city_mexico_city', 'mexico'],
  ['A', 'czech', 'south_africa', '2026-06-18', '12:00', 'America/New_York', 'city_atlanta', 'usa'],
  ['B', 'switzerland', 'bosnia', '2026-06-18', '12:00', 'America/Los_Angeles', 'city_los_angeles', 'usa'],
  ['B', 'canada', 'qatar', '2026-06-18', '15:00', 'America/Vancouver', 'city_vancouver', 'canada'],
  ['A', 'mexico', 'korea', '2026-06-18', '19:00', 'America/Mexico_City', 'city_guadalajara', 'mexico'],
  ['C', 'brazil', 'haiti', '2026-06-19', '21:00', 'America/New_York', 'city_philadelphia', 'usa'],
  ['C', 'scotland', 'morocco', '2026-06-19', '18:00', 'America/New_York', 'city_boston', 'usa'],
  ['D', 'turkey', 'paraguay', '2026-06-19', '20:00', 'America/Los_Angeles', 'city_san_francisco', 'usa'],
  ['D', 'usa', 'australia', '2026-06-19', '12:00', 'America/Los_Angeles', 'city_seattle', 'usa'],
  ['E', 'germany', 'ivory_coast', '2026-06-20', '16:00', 'America/Toronto', 'city_toronto', 'canada'],
  ['E', 'ecuador', 'curacao', '2026-06-20', '19:00', 'America/Chicago', 'city_kansas_city', 'usa'],
  ['F', 'netherlands', 'sweden', '2026-06-20', '12:00', 'America/Chicago', 'city_houston', 'usa'],
  ['F', 'tunisia', 'japan', '2026-06-19', '22:00', 'America/Monterrey', 'city_monterrey', 'mexico'],
  ['H', 'uruguay', 'cape_verde', '2026-06-21', '18:00', 'America/New_York', 'city_miami', 'usa'],
  ['H', 'spain', 'saudi_arabia', '2026-06-21', '12:00', 'America/New_York', 'city_atlanta', 'usa'],
  ['G', 'belgium', 'iran', '2026-06-21', '12:00', 'America/Los_Angeles', 'city_los_angeles', 'usa'],
  ['G', 'new_zealand', 'egypt', '2026-06-21', '18:00', 'America/Vancouver', 'city_vancouver', 'canada'],
  ['I', 'norway', 'senegal', '2026-06-22', '20:00', 'America/New_York', 'city_new_york', 'usa'],
  ['I', 'france', 'iraq', '2026-06-22', '17:00', 'America/New_York', 'city_philadelphia', 'usa'],
  ['J', 'argentina', 'austria', '2026-06-22', '12:00', 'America/Chicago', 'city_dallas', 'usa'],
  ['J', 'jordan', 'algeria', '2026-06-22', '20:00', 'America/Los_Angeles', 'city_san_francisco', 'usa'],
  ['L', 'england', 'ghana', '2026-06-23', '16:00', 'America/New_York', 'city_boston', 'usa'],
  ['L', 'panama', 'croatia', '2026-06-23', '19:00', 'America/Toronto', 'city_toronto', 'canada'],
  ['K', 'portugal', 'uzbekistan', '2026-06-23', '12:00', 'America/Chicago', 'city_houston', 'usa'],
  ['K', 'colombia', 'congo_dr', '2026-06-23', '20:00', 'America/Mexico_City', 'city_guadalajara', 'mexico'],
  ['C', 'scotland', 'brazil', '2026-06-24', '18:00', 'America/New_York', 'city_miami', 'usa'],
  ['C', 'morocco', 'haiti', '2026-06-24', '18:00', 'America/New_York', 'city_atlanta', 'usa'],
  ['B', 'switzerland', 'canada', '2026-06-24', '12:00', 'America/Vancouver', 'city_vancouver', 'canada'],
  ['B', 'bosnia', 'qatar', '2026-06-24', '12:00', 'America/Los_Angeles', 'city_seattle', 'usa'],
  ['A', 'czech', 'mexico', '2026-06-24', '19:00', 'America/Mexico_City', 'city_mexico_city', 'mexico'],
  ['A', 'south_africa', 'korea', '2026-06-24', '19:00', 'America/Monterrey', 'city_monterrey', 'mexico'],
  ['E', 'curacao', 'ivory_coast', '2026-06-25', '16:00', 'America/New_York', 'city_philadelphia', 'usa'],
  ['E', 'ecuador', 'germany', '2026-06-25', '16:00', 'America/New_York', 'city_new_york', 'usa'],
  ['F', 'japan', 'sweden', '2026-06-25', '18:00', 'America/Chicago', 'city_dallas', 'usa'],
  ['F', 'tunisia', 'netherlands', '2026-06-25', '18:00', 'America/Chicago', 'city_kansas_city', 'usa'],
  ['D', 'turkey', 'usa', '2026-06-25', '19:00', 'America/Los_Angeles', 'city_los_angeles', 'usa'],
  ['D', 'paraguay', 'australia', '2026-06-25', '19:00', 'America/Los_Angeles', 'city_san_francisco', 'usa'],
  ['I', 'norway', 'france', '2026-06-26', '15:00', 'America/New_York', 'city_boston', 'usa'],
  ['I', 'senegal', 'iraq', '2026-06-26', '15:00', 'America/Toronto', 'city_toronto', 'canada'],
  ['G', 'egypt', 'iran', '2026-06-26', '20:00', 'America/Los_Angeles', 'city_seattle', 'usa'],
  ['G', 'new_zealand', 'belgium', '2026-06-26', '20:00', 'America/Vancouver', 'city_vancouver', 'canada'],
  ['H', 'cape_verde', 'saudi_arabia', '2026-06-26', '19:00', 'America/Chicago', 'city_houston', 'usa'],
  ['H', 'uruguay', 'spain', '2026-06-26', '18:00', 'America/Mexico_City', 'city_guadalajara', 'mexico'],
  ['L', 'panama', 'england', '2026-06-27', '17:00', 'America/New_York', 'city_new_york', 'usa'],
  ['L', 'croatia', 'ghana', '2026-06-27', '17:00', 'America/New_York', 'city_philadelphia', 'usa'],
  ['J', 'algeria', 'austria', '2026-06-27', '21:00', 'America/Chicago', 'city_kansas_city', 'usa'],
  ['J', 'jordan', 'argentina', '2026-06-27', '21:00', 'America/Chicago', 'city_dallas', 'usa'],
  ['K', 'colombia', 'portugal', '2026-06-27', '19:30', 'America/New_York', 'city_miami', 'usa'],
  ['K', 'congo_dr', 'uzbekistan', '2026-06-27', '19:30', 'America/New_York', 'city_atlanta', 'usa'],
]

function localToUtc(date, time, tz) {
  const [y, m, d] = date.split('-').map(Number)
  const [hh, mm] = time.split(':').map(Number)
  const guess = new Date(Date.UTC(y, m - 1, d, hh, mm))
  const fmt = new Intl.DateTimeFormat('en-US', {
    timeZone: tz,
    hour: 'numeric',
    minute: 'numeric',
    hour12: false,
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  })
  for (let offset = -16; offset <= 16; offset++) {
    const t = new Date(guess.getTime() + offset * 3600000)
    const parts = Object.fromEntries(fmt.formatToParts(t).map((p) => [p.type, p.value]))
    const py = Number(parts.year)
    const pm = Number(parts.month)
    const pd = Number(parts.day)
    let ph = Number(parts.hour)
    if (ph === 24) ph = 0
    const pmin = Number(parts.minute)
    if (py === y && pm === m && pd === d && ph === hh && pmin === mm) return t.toISOString().replace('.000Z', 'Z')
  }
  throw new Error(`fail ${date} ${time} ${tz}`)
}

const out = matches.map(([group, teamA, teamB, date, time, tz, city, home]) => ({
  id: `${teamA}-vs-${teamB}`,
  group,
  teamA,
  teamB,
  kickoffUtc: localToUtc(date, time, tz),
  venueTimezone: tz,
  venueCityKey: city,
  homeTeamId: home,
}))

const body = `/** Official 2026 WC group stage — local kickoffs from FIFA/Roadtrips schedule */\nexport interface GroupStageRow {\n  id: string\n  group: string\n  teamA: string\n  teamB: string\n  kickoffUtc: string\n  venueTimezone: string\n  venueCityKey: string\n  homeTeamId: string\n}\n\nexport const GROUP_STAGE: GroupStageRow[] = ${JSON.stringify(out, null, 2)}\n\nexport const GROUP_LETTERS = ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H', 'I', 'J', 'K', 'L'] as const\n`

writeFileSync(new URL('../src/data/groupStage.ts', import.meta.url), body)
