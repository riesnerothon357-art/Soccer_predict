/** Official 2026 WC group stage — local kickoffs from FIFA/Roadtrips schedule */
export interface GroupStageRow {
  id: string
  group: string
  teamA: string
  teamB: string
  kickoffUtc: string
  venueTimezone: string
  venueCityKey: string
  homeTeamId: string
}

export const GROUP_STAGE: GroupStageRow[] = [
  {
    "id": "mexico-vs-south_africa",
    "group": "A",
    "teamA": "mexico",
    "teamB": "south_africa",
    "kickoffUtc": "2026-06-11T19:00:00Z",
    "venueTimezone": "America/Mexico_City",
    "venueCityKey": "city_mexico_city",
    "homeTeamId": "mexico"
  },
  {
    "id": "korea-vs-czech",
    "group": "A",
    "teamA": "korea",
    "teamB": "czech",
    "kickoffUtc": "2026-06-12T02:00:00Z",
    "venueTimezone": "America/Mexico_City",
    "venueCityKey": "city_guadalajara",
    "homeTeamId": "mexico"
  },
  {
    "id": "canada-vs-bosnia",
    "group": "B",
    "teamA": "canada",
    "teamB": "bosnia",
    "kickoffUtc": "2026-06-12T19:00:00Z",
    "venueTimezone": "America/Toronto",
    "venueCityKey": "city_toronto",
    "homeTeamId": "canada"
  },
  {
    "id": "usa-vs-paraguay",
    "group": "D",
    "teamA": "usa",
    "teamB": "paraguay",
    "kickoffUtc": "2026-06-13T01:00:00Z",
    "venueTimezone": "America/Los_Angeles",
    "venueCityKey": "city_los_angeles",
    "homeTeamId": "usa"
  },
  {
    "id": "haiti-vs-scotland",
    "group": "C",
    "teamA": "haiti",
    "teamB": "scotland",
    "kickoffUtc": "2026-06-14T01:00:00Z",
    "venueTimezone": "America/New_York",
    "venueCityKey": "city_boston",
    "homeTeamId": "usa"
  },
  {
    "id": "australia-vs-turkey",
    "group": "D",
    "teamA": "australia",
    "teamB": "turkey",
    "kickoffUtc": "2026-06-13T04:00:00Z",
    "venueTimezone": "America/Vancouver",
    "venueCityKey": "city_vancouver",
    "homeTeamId": "canada"
  },
  {
    "id": "brazil-vs-morocco",
    "group": "C",
    "teamA": "brazil",
    "teamB": "morocco",
    "kickoffUtc": "2026-06-14T01:00:00Z",
    "venueTimezone": "America/New_York",
    "venueCityKey": "city_new_york",
    "homeTeamId": "usa"
  },
  {
    "id": "qatar-vs-switzerland",
    "group": "B",
    "teamA": "qatar",
    "teamB": "switzerland",
    "kickoffUtc": "2026-06-13T19:00:00Z",
    "venueTimezone": "America/Los_Angeles",
    "venueCityKey": "city_san_francisco",
    "homeTeamId": "usa"
  },
  {
    "id": "ivory_coast-vs-ecuador",
    "group": "E",
    "teamA": "ivory_coast",
    "teamB": "ecuador",
    "kickoffUtc": "2026-06-14T23:00:00Z",
    "venueTimezone": "America/New_York",
    "venueCityKey": "city_philadelphia",
    "homeTeamId": "usa"
  },
  {
    "id": "germany-vs-curacao",
    "group": "E",
    "teamA": "germany",
    "teamB": "curacao",
    "kickoffUtc": "2026-06-14T17:00:00Z",
    "venueTimezone": "America/Chicago",
    "venueCityKey": "city_houston",
    "homeTeamId": "usa"
  },
  {
    "id": "netherlands-vs-japan",
    "group": "F",
    "teamA": "netherlands",
    "teamB": "japan",
    "kickoffUtc": "2026-06-14T20:00:00Z",
    "venueTimezone": "America/Chicago",
    "venueCityKey": "city_dallas",
    "homeTeamId": "usa"
  },
  {
    "id": "sweden-vs-tunisia",
    "group": "F",
    "teamA": "sweden",
    "teamB": "tunisia",
    "kickoffUtc": "2026-06-15T02:00:00Z",
    "venueTimezone": "America/Monterrey",
    "venueCityKey": "city_monterrey",
    "homeTeamId": "mexico"
  },
  {
    "id": "saudi_arabia-vs-uruguay",
    "group": "H",
    "teamA": "saudi_arabia",
    "teamB": "uruguay",
    "kickoffUtc": "2026-06-15T22:00:00Z",
    "venueTimezone": "America/New_York",
    "venueCityKey": "city_miami",
    "homeTeamId": "usa"
  },
  {
    "id": "spain-vs-cape_verde",
    "group": "H",
    "teamA": "spain",
    "teamB": "cape_verde",
    "kickoffUtc": "2026-06-15T16:00:00Z",
    "venueTimezone": "America/New_York",
    "venueCityKey": "city_atlanta",
    "homeTeamId": "usa"
  },
  {
    "id": "iran-vs-new_zealand",
    "group": "G",
    "teamA": "iran",
    "teamB": "new_zealand",
    "kickoffUtc": "2026-06-16T01:00:00Z",
    "venueTimezone": "America/Los_Angeles",
    "venueCityKey": "city_los_angeles",
    "homeTeamId": "usa"
  },
  {
    "id": "belgium-vs-egypt",
    "group": "G",
    "teamA": "belgium",
    "teamB": "egypt",
    "kickoffUtc": "2026-06-15T19:00:00Z",
    "venueTimezone": "America/Los_Angeles",
    "venueCityKey": "city_seattle",
    "homeTeamId": "usa"
  },
  {
    "id": "france-vs-senegal",
    "group": "I",
    "teamA": "france",
    "teamB": "senegal",
    "kickoffUtc": "2026-06-16T19:00:00Z",
    "venueTimezone": "America/New_York",
    "venueCityKey": "city_new_york",
    "homeTeamId": "usa"
  },
  {
    "id": "iraq-vs-norway",
    "group": "I",
    "teamA": "iraq",
    "teamB": "norway",
    "kickoffUtc": "2026-06-16T22:00:00Z",
    "venueTimezone": "America/New_York",
    "venueCityKey": "city_boston",
    "homeTeamId": "usa"
  },
  {
    "id": "argentina-vs-algeria",
    "group": "J",
    "teamA": "argentina",
    "teamB": "algeria",
    "kickoffUtc": "2026-06-17T01:00:00Z",
    "venueTimezone": "America/Chicago",
    "venueCityKey": "city_kansas_city",
    "homeTeamId": "usa"
  },
  {
    "id": "austria-vs-jordan",
    "group": "J",
    "teamA": "austria",
    "teamB": "jordan",
    "kickoffUtc": "2026-06-16T04:00:00Z",
    "venueTimezone": "America/Los_Angeles",
    "venueCityKey": "city_san_francisco",
    "homeTeamId": "usa"
  },
  {
    "id": "ghana-vs-panama",
    "group": "L",
    "teamA": "ghana",
    "teamB": "panama",
    "kickoffUtc": "2026-06-17T23:00:00Z",
    "venueTimezone": "America/Toronto",
    "venueCityKey": "city_toronto",
    "homeTeamId": "canada"
  },
  {
    "id": "england-vs-croatia",
    "group": "L",
    "teamA": "england",
    "teamB": "croatia",
    "kickoffUtc": "2026-06-17T20:00:00Z",
    "venueTimezone": "America/Chicago",
    "venueCityKey": "city_dallas",
    "homeTeamId": "usa"
  },
  {
    "id": "portugal-vs-congo_dr",
    "group": "K",
    "teamA": "portugal",
    "teamB": "congo_dr",
    "kickoffUtc": "2026-06-17T17:00:00Z",
    "venueTimezone": "America/Chicago",
    "venueCityKey": "city_houston",
    "homeTeamId": "usa"
  },
  {
    "id": "uzbekistan-vs-colombia",
    "group": "K",
    "teamA": "uzbekistan",
    "teamB": "colombia",
    "kickoffUtc": "2026-06-18T02:00:00Z",
    "venueTimezone": "America/Mexico_City",
    "venueCityKey": "city_mexico_city",
    "homeTeamId": "mexico"
  },
  {
    "id": "czech-vs-south_africa",
    "group": "A",
    "teamA": "czech",
    "teamB": "south_africa",
    "kickoffUtc": "2026-06-18T16:00:00Z",
    "venueTimezone": "America/New_York",
    "venueCityKey": "city_atlanta",
    "homeTeamId": "usa"
  },
  {
    "id": "switzerland-vs-bosnia",
    "group": "B",
    "teamA": "switzerland",
    "teamB": "bosnia",
    "kickoffUtc": "2026-06-18T19:00:00Z",
    "venueTimezone": "America/Los_Angeles",
    "venueCityKey": "city_los_angeles",
    "homeTeamId": "usa"
  },
  {
    "id": "canada-vs-qatar",
    "group": "B",
    "teamA": "canada",
    "teamB": "qatar",
    "kickoffUtc": "2026-06-18T22:00:00Z",
    "venueTimezone": "America/Vancouver",
    "venueCityKey": "city_vancouver",
    "homeTeamId": "canada"
  },
  {
    "id": "mexico-vs-korea",
    "group": "A",
    "teamA": "mexico",
    "teamB": "korea",
    "kickoffUtc": "2026-06-19T01:00:00Z",
    "venueTimezone": "America/Mexico_City",
    "venueCityKey": "city_guadalajara",
    "homeTeamId": "mexico"
  },
  {
    "id": "brazil-vs-haiti",
    "group": "C",
    "teamA": "brazil",
    "teamB": "haiti",
    "kickoffUtc": "2026-06-20T01:00:00Z",
    "venueTimezone": "America/New_York",
    "venueCityKey": "city_philadelphia",
    "homeTeamId": "usa"
  },
  {
    "id": "scotland-vs-morocco",
    "group": "C",
    "teamA": "scotland",
    "teamB": "morocco",
    "kickoffUtc": "2026-06-19T22:00:00Z",
    "venueTimezone": "America/New_York",
    "venueCityKey": "city_boston",
    "homeTeamId": "usa"
  },
  {
    "id": "turkey-vs-paraguay",
    "group": "D",
    "teamA": "turkey",
    "teamB": "paraguay",
    "kickoffUtc": "2026-06-20T03:00:00Z",
    "venueTimezone": "America/Los_Angeles",
    "venueCityKey": "city_san_francisco",
    "homeTeamId": "usa"
  },
  {
    "id": "usa-vs-australia",
    "group": "D",
    "teamA": "usa",
    "teamB": "australia",
    "kickoffUtc": "2026-06-19T19:00:00Z",
    "venueTimezone": "America/Los_Angeles",
    "venueCityKey": "city_seattle",
    "homeTeamId": "usa"
  },
  {
    "id": "germany-vs-ivory_coast",
    "group": "E",
    "teamA": "germany",
    "teamB": "ivory_coast",
    "kickoffUtc": "2026-06-20T20:00:00Z",
    "venueTimezone": "America/Toronto",
    "venueCityKey": "city_toronto",
    "homeTeamId": "canada"
  },
  {
    "id": "ecuador-vs-curacao",
    "group": "E",
    "teamA": "ecuador",
    "teamB": "curacao",
    "kickoffUtc": "2026-06-21T00:00:00Z",
    "venueTimezone": "America/Chicago",
    "venueCityKey": "city_kansas_city",
    "homeTeamId": "usa"
  },
  {
    "id": "netherlands-vs-sweden",
    "group": "F",
    "teamA": "netherlands",
    "teamB": "sweden",
    "kickoffUtc": "2026-06-20T17:00:00Z",
    "venueTimezone": "America/Chicago",
    "venueCityKey": "city_houston",
    "homeTeamId": "usa"
  },
  {
    "id": "tunisia-vs-japan",
    "group": "F",
    "teamA": "tunisia",
    "teamB": "japan",
    "kickoffUtc": "2026-06-20T04:00:00Z",
    "venueTimezone": "America/Monterrey",
    "venueCityKey": "city_monterrey",
    "homeTeamId": "mexico"
  },
  {
    "id": "uruguay-vs-cape_verde",
    "group": "H",
    "teamA": "uruguay",
    "teamB": "cape_verde",
    "kickoffUtc": "2026-06-21T22:00:00Z",
    "venueTimezone": "America/New_York",
    "venueCityKey": "city_miami",
    "homeTeamId": "usa"
  },
  {
    "id": "spain-vs-saudi_arabia",
    "group": "H",
    "teamA": "spain",
    "teamB": "saudi_arabia",
    "kickoffUtc": "2026-06-21T16:00:00Z",
    "venueTimezone": "America/New_York",
    "venueCityKey": "city_atlanta",
    "homeTeamId": "usa"
  },
  {
    "id": "belgium-vs-iran",
    "group": "G",
    "teamA": "belgium",
    "teamB": "iran",
    "kickoffUtc": "2026-06-21T19:00:00Z",
    "venueTimezone": "America/Los_Angeles",
    "venueCityKey": "city_los_angeles",
    "homeTeamId": "usa"
  },
  {
    "id": "new_zealand-vs-egypt",
    "group": "G",
    "teamA": "new_zealand",
    "teamB": "egypt",
    "kickoffUtc": "2026-06-22T01:00:00Z",
    "venueTimezone": "America/Vancouver",
    "venueCityKey": "city_vancouver",
    "homeTeamId": "canada"
  },
  {
    "id": "norway-vs-senegal",
    "group": "I",
    "teamA": "norway",
    "teamB": "senegal",
    "kickoffUtc": "2026-06-23T00:00:00Z",
    "venueTimezone": "America/New_York",
    "venueCityKey": "city_new_york",
    "homeTeamId": "usa"
  },
  {
    "id": "france-vs-iraq",
    "group": "I",
    "teamA": "france",
    "teamB": "iraq",
    "kickoffUtc": "2026-06-22T21:00:00Z",
    "venueTimezone": "America/New_York",
    "venueCityKey": "city_philadelphia",
    "homeTeamId": "usa"
  },
  {
    "id": "argentina-vs-austria",
    "group": "J",
    "teamA": "argentina",
    "teamB": "austria",
    "kickoffUtc": "2026-06-22T17:00:00Z",
    "venueTimezone": "America/Chicago",
    "venueCityKey": "city_dallas",
    "homeTeamId": "usa"
  },
  {
    "id": "jordan-vs-algeria",
    "group": "J",
    "teamA": "jordan",
    "teamB": "algeria",
    "kickoffUtc": "2026-06-23T03:00:00Z",
    "venueTimezone": "America/Los_Angeles",
    "venueCityKey": "city_san_francisco",
    "homeTeamId": "usa"
  },
  {
    "id": "england-vs-ghana",
    "group": "L",
    "teamA": "england",
    "teamB": "ghana",
    "kickoffUtc": "2026-06-23T20:00:00Z",
    "venueTimezone": "America/New_York",
    "venueCityKey": "city_boston",
    "homeTeamId": "usa"
  },
  {
    "id": "panama-vs-croatia",
    "group": "L",
    "teamA": "panama",
    "teamB": "croatia",
    "kickoffUtc": "2026-06-23T23:00:00Z",
    "venueTimezone": "America/Toronto",
    "venueCityKey": "city_toronto",
    "homeTeamId": "canada"
  },
  {
    "id": "portugal-vs-uzbekistan",
    "group": "K",
    "teamA": "portugal",
    "teamB": "uzbekistan",
    "kickoffUtc": "2026-06-23T17:00:00Z",
    "venueTimezone": "America/Chicago",
    "venueCityKey": "city_houston",
    "homeTeamId": "usa"
  },
  {
    "id": "colombia-vs-congo_dr",
    "group": "K",
    "teamA": "colombia",
    "teamB": "congo_dr",
    "kickoffUtc": "2026-06-24T02:00:00Z",
    "venueTimezone": "America/Mexico_City",
    "venueCityKey": "city_guadalajara",
    "homeTeamId": "mexico"
  },
  {
    "id": "scotland-vs-brazil",
    "group": "C",
    "teamA": "scotland",
    "teamB": "brazil",
    "kickoffUtc": "2026-06-24T22:00:00Z",
    "venueTimezone": "America/New_York",
    "venueCityKey": "city_miami",
    "homeTeamId": "usa"
  },
  {
    "id": "morocco-vs-haiti",
    "group": "C",
    "teamA": "morocco",
    "teamB": "haiti",
    "kickoffUtc": "2026-06-24T22:00:00Z",
    "venueTimezone": "America/New_York",
    "venueCityKey": "city_atlanta",
    "homeTeamId": "usa"
  },
  {
    "id": "switzerland-vs-canada",
    "group": "B",
    "teamA": "switzerland",
    "teamB": "canada",
    "kickoffUtc": "2026-06-24T19:00:00Z",
    "venueTimezone": "America/Vancouver",
    "venueCityKey": "city_vancouver",
    "homeTeamId": "canada"
  },
  {
    "id": "bosnia-vs-qatar",
    "group": "B",
    "teamA": "bosnia",
    "teamB": "qatar",
    "kickoffUtc": "2026-06-24T19:00:00Z",
    "venueTimezone": "America/Los_Angeles",
    "venueCityKey": "city_seattle",
    "homeTeamId": "usa"
  },
  {
    "id": "czech-vs-mexico",
    "group": "A",
    "teamA": "czech",
    "teamB": "mexico",
    "kickoffUtc": "2026-06-25T01:00:00Z",
    "venueTimezone": "America/Mexico_City",
    "venueCityKey": "city_mexico_city",
    "homeTeamId": "mexico"
  },
  {
    "id": "south_africa-vs-korea",
    "group": "A",
    "teamA": "south_africa",
    "teamB": "korea",
    "kickoffUtc": "2026-06-25T01:00:00Z",
    "venueTimezone": "America/Monterrey",
    "venueCityKey": "city_monterrey",
    "homeTeamId": "mexico"
  },
  {
    "id": "curacao-vs-ivory_coast",
    "group": "E",
    "teamA": "curacao",
    "teamB": "ivory_coast",
    "kickoffUtc": "2026-06-25T20:00:00Z",
    "venueTimezone": "America/New_York",
    "venueCityKey": "city_philadelphia",
    "homeTeamId": "usa"
  },
  {
    "id": "ecuador-vs-germany",
    "group": "E",
    "teamA": "ecuador",
    "teamB": "germany",
    "kickoffUtc": "2026-06-25T20:00:00Z",
    "venueTimezone": "America/New_York",
    "venueCityKey": "city_new_york",
    "homeTeamId": "usa"
  },
  {
    "id": "japan-vs-sweden",
    "group": "F",
    "teamA": "japan",
    "teamB": "sweden",
    "kickoffUtc": "2026-06-25T23:00:00Z",
    "venueTimezone": "America/Chicago",
    "venueCityKey": "city_dallas",
    "homeTeamId": "usa"
  },
  {
    "id": "tunisia-vs-netherlands",
    "group": "F",
    "teamA": "tunisia",
    "teamB": "netherlands",
    "kickoffUtc": "2026-06-25T23:00:00Z",
    "venueTimezone": "America/Chicago",
    "venueCityKey": "city_kansas_city",
    "homeTeamId": "usa"
  },
  {
    "id": "turkey-vs-usa",
    "group": "D",
    "teamA": "turkey",
    "teamB": "usa",
    "kickoffUtc": "2026-06-26T02:00:00Z",
    "venueTimezone": "America/Los_Angeles",
    "venueCityKey": "city_los_angeles",
    "homeTeamId": "usa"
  },
  {
    "id": "paraguay-vs-australia",
    "group": "D",
    "teamA": "paraguay",
    "teamB": "australia",
    "kickoffUtc": "2026-06-26T02:00:00Z",
    "venueTimezone": "America/Los_Angeles",
    "venueCityKey": "city_san_francisco",
    "homeTeamId": "usa"
  },
  {
    "id": "norway-vs-france",
    "group": "I",
    "teamA": "norway",
    "teamB": "france",
    "kickoffUtc": "2026-06-26T19:00:00Z",
    "venueTimezone": "America/New_York",
    "venueCityKey": "city_boston",
    "homeTeamId": "usa"
  },
  {
    "id": "senegal-vs-iraq",
    "group": "I",
    "teamA": "senegal",
    "teamB": "iraq",
    "kickoffUtc": "2026-06-26T19:00:00Z",
    "venueTimezone": "America/Toronto",
    "venueCityKey": "city_toronto",
    "homeTeamId": "canada"
  },
  {
    "id": "egypt-vs-iran",
    "group": "G",
    "teamA": "egypt",
    "teamB": "iran",
    "kickoffUtc": "2026-06-27T03:00:00Z",
    "venueTimezone": "America/Los_Angeles",
    "venueCityKey": "city_seattle",
    "homeTeamId": "usa"
  },
  {
    "id": "new_zealand-vs-belgium",
    "group": "G",
    "teamA": "new_zealand",
    "teamB": "belgium",
    "kickoffUtc": "2026-06-27T03:00:00Z",
    "venueTimezone": "America/Vancouver",
    "venueCityKey": "city_vancouver",
    "homeTeamId": "canada"
  },
  {
    "id": "cape_verde-vs-saudi_arabia",
    "group": "H",
    "teamA": "cape_verde",
    "teamB": "saudi_arabia",
    "kickoffUtc": "2026-06-27T00:00:00Z",
    "venueTimezone": "America/Chicago",
    "venueCityKey": "city_houston",
    "homeTeamId": "usa"
  },
  {
    "id": "uruguay-vs-spain",
    "group": "H",
    "teamA": "uruguay",
    "teamB": "spain",
    "kickoffUtc": "2026-06-27T00:00:00Z",
    "venueTimezone": "America/Mexico_City",
    "venueCityKey": "city_guadalajara",
    "homeTeamId": "mexico"
  },
  {
    "id": "panama-vs-england",
    "group": "L",
    "teamA": "panama",
    "teamB": "england",
    "kickoffUtc": "2026-06-27T21:00:00Z",
    "venueTimezone": "America/New_York",
    "venueCityKey": "city_new_york",
    "homeTeamId": "usa"
  },
  {
    "id": "croatia-vs-ghana",
    "group": "L",
    "teamA": "croatia",
    "teamB": "ghana",
    "kickoffUtc": "2026-06-27T21:00:00Z",
    "venueTimezone": "America/New_York",
    "venueCityKey": "city_philadelphia",
    "homeTeamId": "usa"
  },
  {
    "id": "algeria-vs-austria",
    "group": "J",
    "teamA": "algeria",
    "teamB": "austria",
    "kickoffUtc": "2026-06-28T02:00:00Z",
    "venueTimezone": "America/Chicago",
    "venueCityKey": "city_kansas_city",
    "homeTeamId": "usa"
  },
  {
    "id": "jordan-vs-argentina",
    "group": "J",
    "teamA": "jordan",
    "teamB": "argentina",
    "kickoffUtc": "2026-06-28T02:00:00Z",
    "venueTimezone": "America/Chicago",
    "venueCityKey": "city_dallas",
    "homeTeamId": "usa"
  },
  {
    "id": "colombia-vs-portugal",
    "group": "K",
    "teamA": "colombia",
    "teamB": "portugal",
    "kickoffUtc": "2026-06-27T23:30:00Z",
    "venueTimezone": "America/New_York",
    "venueCityKey": "city_miami",
    "homeTeamId": "usa"
  },
  {
    "id": "congo_dr-vs-uzbekistan",
    "group": "K",
    "teamA": "congo_dr",
    "teamB": "uzbekistan",
    "kickoffUtc": "2026-06-27T23:30:00Z",
    "venueTimezone": "America/New_York",
    "venueCityKey": "city_atlanta",
    "homeTeamId": "usa"
  }
]

export const GROUP_LETTERS = ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H', 'I', 'J', 'K', 'L'] as const
