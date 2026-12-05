import { afterEach, describe, expect, it, vi } from 'vitest'
import { adaptSatellite, fetchSatelliteById } from '../services/satellitesApi'

describe('satellitesApi', () => {
  afterEach(() => {
    vi.restoreAllMocks()
  })

  it('adapts raw CelesTrak ISS data into plain-English atlas fields', () => {
    const sat = adaptSatellite({
      NORAD_CAT_ID: 25544,
      OBJECT_NAME: 'ISS (ZARYA)',
      OBJECT_ID: '1998-067A',
      MEAN_MOTION: 15.497,
      INCLINATION: 51.6302,
      ECCENTRICITY: 0.0007,
    })

    expect(sat.id).toBe('25544')
    expect(sat.no).toBe('N-25544')
    expect(sat.kind).toBe('station')
    expect(sat.orbitZone).toBe('LEO')
    expect(sat.launched).toBe('1998')
    expect(sat.incl).toBe(51.6)
    expect(sat.alt).toBeGreaterThan(380)
    expect(sat.alt).toBeLessThan(450)
  })

  it('classifies geostationary orbit accurately', () => {
    const geoSat = adaptSatellite({
      NORAD_CAT_ID: 51850,
      OBJECT_NAME: 'GOES 18',
      OBJECT_ID: '2022-021A',
      MEAN_MOTION: 1.0027,
      INCLINATION: 0.05,
      ECCENTRICITY: 0.0002,
    })

    expect(geoSat.orbitZone).toBe('GEO')
    expect(geoSat.kind).toBe('weather')
  })

  it('returns null without fetching for non-numeric IDs', async () => {
    const fetchSpy = vi.spyOn(globalThis, 'fetch')
    const result = await fetchSatelliteById('invalid-id')

    expect(result).toBeNull()
    expect(fetchSpy).not.toHaveBeenCalled()
  })

  it('returns null on 404 and throws on server errors', async () => {
    vi.spyOn(globalThis, 'fetch').mockResolvedValueOnce({ status: 404, ok: false })
    await expect(fetchSatelliteById('9999999')).resolves.toBeNull()

    vi.spyOn(globalThis, 'fetch').mockResolvedValueOnce({ status: 500, ok: false })
    await expect(fetchSatelliteById('25544')).rejects.toThrow('HTTP 500')
  })
})
