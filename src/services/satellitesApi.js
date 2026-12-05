const BASE_URL = 'https://celestrak.org/NORAD/elements/gp.php'
const EARTH_MU = 398600.4418 // Earth standard gravitational parameter (km^3/s^2)
const EARTH_RADIUS_KM = 6371

export const GROUP_BY_KIND = {
  all: 'visual',
  comms: 'ses',
  observation: 'resource',
  navigation: 'gnss',
  weather: 'weather',
  science: 'science',
  station: 'stations',
  broadband: 'oneweb',
  cubesat: 'cubesat',
}

const ACCENT_BY_KIND = {
  comms: '#F3B6A6',
  observation: '#2A4BB5',
  navigation: '#1E8A7E',
  weather: '#E8512B',
  science: '#E8512B',
  station: '#F2B52E',
  broadband: '#F2B52E',
  cubesat: '#CDBDEA',
}

function calcOrbitMetrics(meanMotion) {
  const revPerDay = Number(meanMotion) || 15
  const periodMin = 1440 / revPerDay
  const radPerSec = (revPerDay * 2 * Math.PI) / 86400
  const semiMajorAxis = Math.cbrt(EARTH_MU / (radPerSec * radPerSec))
  const alt = Math.max(160, Math.round(semiMajorAxis - EARTH_RADIUS_KM))

  const periodLabel =
    periodMin >= 120
      ? `${Math.floor(periodMin / 60)} h ${Math.round(periodMin % 60)} min`
      : `${Math.round(periodMin)} min`

  let orbitZone = 'LEO'
  if (alt >= 34000 && alt <= 37500) orbitZone = 'GEO'
  else if (alt > 37500) orbitZone = 'HEO'
  else if (alt >= 2000) orbitZone = 'MEO'

  return { alt, periodMin, periodLabel, orbitZone }
}

function inferKind(name = '', alt = 500, forcedKind = null) {
  if (forcedKind && forcedKind !== 'all') return forcedKind
  const n = name.toUpperCase()
  if (n.includes('ISS') || n.includes('CSS') || n.includes('TIANGONG') || n.includes('ZARYA')) return 'station'
  if (n.includes('GPS') || n.includes('GALILEO') || n.includes('GLONASS') || n.includes('BEIDOU') || n.includes('NAVSTAR')) return 'navigation'
  if (n.includes('NOAA') || n.includes('GOES') || n.includes('METEOSAT') || n.includes('METEOR') || n.includes('FENGYUN')) return 'weather'
  if (n.includes('STARLINK') || n.includes('ONEWEB') || n.includes('IRIDIUM')) return 'broadband'
  if (n.includes('CUBESAT') || n.includes('DOVE') || n.includes('FLOCK') || n.includes('LEMUR')) return 'cubesat'
  if (n.includes('HUBBLE') || n.includes('HST') || n.includes('CHANDRA') || n.includes('SWIFT') || n.includes('FERMI')) return 'science'
  if (n.includes('SENTINEL') || n.includes('LANDSAT') || n.includes('TERRA') || n.includes('AQUA') || n.includes('SPOT')) return 'observation'
  if (alt >= 34000) return 'comms'
  return 'observation'
}

function buildPlainEnglishCopy({ altLabel, inclLabel, periodLabel, orbitZone, launched, objectId }) {
  const zoneExplain = {
    LEO: 'Low Earth Orbit, close enough to cross the sky in just minutes',
    MEO: 'Medium Earth Orbit, high above the atmosphere',
    GEO: 'Geostationary Orbit, matching Earth’s spin so it stays over one region',
    HEO: 'High Earth Orbit, looping far out into space',
  }[orbitZone]

  return {
    lede: `Flying in ${zoneExplain} at about ${altLabel}, this spacecraft completes one lap around Earth every ${periodLabel} at a ${inclLabel} tilt.`,
    fact: `Launched in ${launched} (international ID ${objectId || 'N/A'}). Orbital numbers come live from CelesTrak NORAD tracking data.`,
  }
}

export function adaptSatellite(raw, forcedKind = null) {
  const { alt, periodLabel, orbitZone } = calcOrbitMetrics(raw.MEAN_MOTION)
  const incl = Number((raw.INCLINATION ?? 0).toFixed(1))
  const altLabel = `${alt.toLocaleString('en-US')} km`
  const inclLabel = `${incl}°`
  const launched = raw.OBJECT_ID && /^\d{4}/.test(raw.OBJECT_ID) ? raw.OBJECT_ID.slice(0, 4) : 'Unknown'
  const kind = inferKind(raw.OBJECT_NAME, alt, forcedKind)
  const { lede, fact } = buildPlainEnglishCopy({
    altLabel,
    inclLabel,
    periodLabel,
    orbitZone,
    launched,
    objectId: raw.OBJECT_ID,
  })

  return {
    id: String(raw.NORAD_CAT_ID),
    no: `N-${raw.NORAD_CAT_ID}`,
    name: raw.OBJECT_NAME?.trim() || `NORAD ${raw.NORAD_CAT_ID}`,
    operator: `COSPAR ${raw.OBJECT_ID || 'Unknown'}`,
    kind,
    orbitZone,
    launched,
    alt,
    altLabel,
    incl,
    inclLabel,
    period: periodLabel,
    eccentricity: Number(raw.ECCENTRICITY ?? 0).toFixed(4),
    lede,
    fact,
    accent: ACCENT_BY_KIND[kind] || '#F2B52E',
  }
}

export async function fetchSatelliteGroup(kind = 'all', { signal } = {}) {
  const group = GROUP_BY_KIND[kind] || GROUP_BY_KIND.all
  const res = await fetch(`${BASE_URL}?GROUP=${encodeURIComponent(group)}&FORMAT=json`, { signal })
  if (!res.ok) {
    throw new Error(`Could not load satellites from CelesTrak (HTTP ${res.status}).`)
  }
  const data = await res.json()
  if (!Array.isArray(data)) {
    throw new Error('Unexpected response format from CelesTrak.')
  }
  const forced = kind === 'all' ? null : kind
  return data.map((item) => adaptSatellite(item, forced))
}

export async function fetchSatelliteById(id, { signal } = {}) {
  if (!/^\d+$/.test(String(id))) return null
  const res = await fetch(`${BASE_URL}?CATNR=${encodeURIComponent(id)}&FORMAT=json`, { signal })
  if (res.status === 404 || res.status === 400) return null
  if (!res.ok) {
    throw new Error(`Could not load satellite #${id} from CelesTrak (HTTP ${res.status}).`)
  }
  const data = await res.json()
  if (!Array.isArray(data) || data.length === 0) return null
  return adaptSatellite(data[0])
}