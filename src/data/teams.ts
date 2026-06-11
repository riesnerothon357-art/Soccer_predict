import type { Team, TeamStats } from './matches'

function stats(id: string): TeamStats {
  let h = 0
  for (const c of id) h = (h * 31 + c.charCodeAt(0)) % 997
  const pick = (min: number, max: number, salt: number) => min + ((h + salt) % (max - min + 1))
  return {
    starPower: pick(62, 86, 1),
    homeMagic: pick(34, 82, 3),
    defense: pick(58, 82, 5),
    luck: pick(48, 72, 7),
    form: pick(55, 80, 9),
    travel: pick(45, 78, 11),
  }
}

type TeamDef = { id: string; flagCode: string; colors: [string, string] }

const TEAM_DEFS: TeamDef[] = [
  { id: 'mexico', flagCode: 'mx', colors: ['#006847', '#CE1126'] },
  { id: 'south_africa', flagCode: 'za', colors: ['#007A4D', '#FFB612'] },
  { id: 'korea', flagCode: 'kr', colors: ['#CD2E3A', '#0047A0'] },
  { id: 'czech', flagCode: 'cz', colors: ['#11457E', '#D7141A'] },
  { id: 'canada', flagCode: 'ca', colors: ['#FF0000', '#FFFFFF'] },
  { id: 'bosnia', flagCode: 'ba', colors: ['#002395', '#FECB00'] },
  { id: 'qatar', flagCode: 'qa', colors: ['#8A1538', '#FFFFFF'] },
  { id: 'switzerland', flagCode: 'ch', colors: ['#FF0000', '#FFFFFF'] },
  { id: 'brazil', flagCode: 'br', colors: ['#009C3B', '#FFDF00'] },
  { id: 'morocco', flagCode: 'ma', colors: ['#C1272D', '#006233'] },
  { id: 'haiti', flagCode: 'ht', colors: ['#00209F', '#D21034'] },
  { id: 'scotland', flagCode: 'sct', colors: ['#0065BD', '#FFFFFF'] },
  { id: 'usa', flagCode: 'us', colors: ['#3C3B6E', '#B22234'] },
  { id: 'paraguay', flagCode: 'py', colors: ['#D52B1E', '#0038A8'] },
  { id: 'australia', flagCode: 'au', colors: ['#00843D', '#FFCD00'] },
  { id: 'turkey', flagCode: 'tr', colors: ['#E30A17', '#FFFFFF'] },
  { id: 'germany', flagCode: 'de', colors: ['#000000', '#DD0000'] },
  { id: 'curacao', flagCode: 'cw', colors: ['#002B7F', '#FCD116'] },
  { id: 'ivory_coast', flagCode: 'ci', colors: ['#F77F00', '#009E60'] },
  { id: 'ecuador', flagCode: 'ec', colors: ['#FFD100', '#034EA2'] },
  { id: 'netherlands', flagCode: 'nl', colors: ['#FF6600', '#21468B'] },
  { id: 'japan', flagCode: 'jp', colors: ['#BC002D', '#FFFFFF'] },
  { id: 'tunisia', flagCode: 'tn', colors: ['#E70013', '#FFFFFF'] },
  { id: 'sweden', flagCode: 'se', colors: ['#006AA7', '#FECC00'] },
  { id: 'belgium', flagCode: 'be', colors: ['#FDDA24', '#EF3340'] },
  { id: 'egypt', flagCode: 'eg', colors: ['#CE1126', '#000000'] },
  { id: 'iran', flagCode: 'ir', colors: ['#239F40', '#FFFFFF'] },
  { id: 'new_zealand', flagCode: 'nz', colors: ['#000000', '#FFFFFF'] },
  { id: 'spain', flagCode: 'es', colors: ['#AA151B', '#F1BF00'] },
  { id: 'cape_verde', flagCode: 'cv', colors: ['#003893', '#CF2027'] },
  { id: 'saudi_arabia', flagCode: 'sa', colors: ['#006C35', '#FFFFFF'] },
  { id: 'uruguay', flagCode: 'uy', colors: ['#0038A8', '#FFFFFF'] },
  { id: 'france', flagCode: 'fr', colors: ['#0055A4', '#EF4135'] },
  { id: 'senegal', flagCode: 'sn', colors: ['#00853F', '#FDEF42'] },
  { id: 'iraq', flagCode: 'iq', colors: ['#CE1126', '#000000'] },
  { id: 'norway', flagCode: 'no', colors: ['#BA0C2F', '#00205B'] },
  { id: 'argentina', flagCode: 'ar', colors: ['#74ACDF', '#FFFFFF'] },
  { id: 'algeria', flagCode: 'dz', colors: ['#006233', '#FFFFFF'] },
  { id: 'austria', flagCode: 'at', colors: ['#ED2939', '#FFFFFF'] },
  { id: 'jordan', flagCode: 'jo', colors: ['#007A3D', '#000000'] },
  { id: 'portugal', flagCode: 'pt', colors: ['#006600', '#FF0000'] },
  { id: 'congo_dr', flagCode: 'cd', colors: ['#007FFF', '#F7D618'] },
  { id: 'uzbekistan', flagCode: 'uz', colors: ['#1EB53A', '#0099B5'] },
  { id: 'colombia', flagCode: 'co', colors: ['#FCD116', '#003893'] },
  { id: 'england', flagCode: 'eng', colors: ['#FFFFFF', '#CE1124'] },
  { id: 'croatia', flagCode: 'hr', colors: ['#FF0000', '#FFFFFF'] },
  { id: 'ghana', flagCode: 'gh', colors: ['#EF3340', '#FCD116'] },
  { id: 'panama', flagCode: 'pa', colors: ['#DA121A', '#072357'] },
]

export const TEAMS: Record<string, Team> = Object.fromEntries(
  TEAM_DEFS.map((def) => [
    def.id,
    {
      id: def.id,
      flagCode: def.flagCode,
      colors: def.colors,
      stats: stats(def.id),
    } satisfies Team,
  ]),
)

export function getTeam(id: string): Team {
  const team = TEAMS[id]
  if (!team) throw new Error(`Unknown team: ${id}`)
  return team
}
