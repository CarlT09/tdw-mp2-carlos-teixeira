const WIKI_API = 'https://en.wikipedia.org/w/api.php'

export const TYPE_PHOTO_EXAMPLES = {
  comms: {
    title: 'Telstar 1',
    caption: 'Telstar 1 · pioneer active communications relay (1962)',
  },
  observation: {
    title: 'Sentinel-2',
    caption: 'Sentinel-2 · Copernicus optical Earth observation craft',
  },
  navigation: {
    title: 'GPS Block III',
    caption: 'GPS Block III · medium-Earth navigation spacecraft',
  },
  weather: {
    title: 'GOES-18',
    caption: 'GOES-18 · geostationary weather satellite at integration',
  },
  science: {
    title: 'Hubble Space Telescope',
    caption: 'Hubble Space Telescope · orbital observatory in LEO',
  },
  station: {
    title: 'International Space Station',
    caption: 'International Space Station · crewed modular station',
  },
  broadband: {
    title: 'Iridium satellite constellation',
    caption: 'Iridium satellite · LEO communications constellation hardware',
  },
  cubesat: {
    title: 'CubeSat',
    caption: 'nCube-2 · standardised 10 cm CubeSat hardware',
  },
}

function isUsablePhoto(url) {
  if (!url) return false
  const lower = url.toLowerCase()
  return !/\.(svg|gif)\b|logo|icon|flag_of|emblem|insignia|patch|diagram|tysons_tower/.test(lower)
}

function resolveSearchTarget(satellite) {
  const raw = (satellite?.name || '').trim()
  if (!raw) return null

  if (/^ISS\b/i.test(raw)) return { title: 'International Space Station' }
  if (/^CSS\b|TIANHE|WENTIAN|MENGTIAN/i.test(raw)) return { title: 'Tiangong space station' }
  if (/^HST\b|HUBBLE/i.test(raw)) return { title: 'Hubble Space Telescope' }
  if (/^JWST|JAMES WEBB/i.test(raw)) return { title: 'James Webb Space Telescope' }
  if (/^ONEWEB/i.test(raw)) return { title: 'Eutelsat OneWeb' }
  if (/^IRIDIUM/i.test(raw)) return { title: 'Iridium satellite constellation' }
  if (/^STARLINK/i.test(raw)) return { search: 'Falcon 9 Starlink launch' }

  const goesMatch = raw.match(/GOES[\s-]*(\d+)/i)
  if (goesMatch) return { title: `GOES-${goesMatch[1]}` }

  const meteosatMatch = raw.match(/METEOSAT[\s-]*(\d+)/i)
  if (meteosatMatch) return { title: `Meteosat ${meteosatMatch[1]}` }

  const sentinelMatch = raw.match(/SENTINEL[\s-]*(\d+\w?)/i)
  if (sentinelMatch) return { title: `Sentinel-${sentinelMatch[1]}` }

  const landsatMatch = raw.match(/LANDSAT[\s-]*(\d+)/i)
  if (landsatMatch) return { title: `Landsat ${landsatMatch[1]}` }

  if (/^GPS\s+BIII/i.test(raw)) return { title: 'GPS Block III' }
  if (/^GPS\s+BIIF/i.test(raw)) return { title: 'GPS Block IIF' }
  if (/^GPS\s+BIIR/i.test(raw)) return { title: 'GPS IIR-1' }

  // Remove tags CelesTrak como (PRN 22), (USA 172), R/B, DEB ou sufixos numéricos longos
  const cleaned = raw
    .replace(/\([^)]*\)/g, '')
    .replace(/\b(R\/B|DEB|PLAT)\b/gi, '')
    .replace(/-\d{3,}$/g, '')
    .replace(/\s+/g, ' ')
    .trim()

  if (!cleaned) return null
  const needsContext = !/satellite|station|telescope|cubesat/i.test(cleaned)
  return { search: needsContext ? `${cleaned} satellite` : cleaned }
}

async function queryWikipediaImage(params, { signal } = {}) {
  const url = new URL(WIKI_API)
  url.search = new URLSearchParams({
    action: 'query',
    prop: 'pageimages|info',
    inprop: 'url',
    piprop: 'thumbnail',
    pithumbsize: '800',
    redirects: '1',
    format: 'json',
    origin: '*',
    ...params,
  }).toString()

  const res = await fetch(url.toString(), { signal })
  if (!res.ok) return null

  const data = await res.json()
  const pages = Object.values(data?.query?.pages || {}).sort((a, b) => (a.index ?? 0) - (b.index ?? 0))
  const match = pages.find((p) => isUsablePhoto(p?.thumbnail?.source))
  if (!match) return null

  return {
    src: match.thumbnail.source,
    title: match.title,
    pageUrl: match.fullurl || `https://en.wikipedia.org/wiki/${encodeURIComponent(match.title.replace(/ /g, '_'))}`,
  }
}

export async function fetchTypeExamplePhoto(typeId, { signal } = {}) {
  const example = TYPE_PHOTO_EXAMPLES[typeId]
  if (!example) return null

  const photo = await queryWikipediaImage({ titles: example.title }, { signal })
  if (!photo) return null

  return {
    ...photo,
    caption: example.caption,
  }
}

export async function fetchSatellitePhoto(satellite, { signal } = {}) {
  const target = resolveSearchTarget(satellite)
  if (!target) return null

  const params = target.title ? { titles: target.title } : { generator: 'search', gsrsearch: target.search, gsrlimit: '4' }
  const photo = await queryWikipediaImage(params, { signal })
  if (!photo) return null

  return {
    ...photo,
    caption: `${photo.title} · matched for ${satellite.name}`,
  }
}
