import { afterEach, describe, expect, it, vi } from 'vitest'
import { fetchSatellitePhoto, fetchTypeExamplePhoto } from '../services/photosApi'

describe('photosApi', () => {
  afterEach(() => {
    vi.restoreAllMocks()
  })

  it('returns null without fetching for unknown satellite type IDs', async () => {
    const fetchSpy = vi.spyOn(globalThis, 'fetch')
    const result = await fetchTypeExamplePhoto('unknown')

    expect(result).toBeNull()
    expect(fetchSpy).not.toHaveBeenCalled()
  })

  it('fetches curated example photo and caption for a known type', async () => {
    vi.spyOn(globalThis, 'fetch').mockResolvedValueOnce({
      ok: true,
      json: async () => ({
        query: {
          pages: {
            1: {
              title: 'Hubble Space Telescope',
              fullurl: 'https://en.wikipedia.org/wiki/Hubble_Space_Telescope',
              thumbnail: { source: 'https://upload.wikimedia.org/hubble.jpg' },
            },
          },
        },
      }),
    })

    const photo = await fetchTypeExamplePhoto('science')

    expect(photo).toEqual({
      src: 'https://upload.wikimedia.org/hubble.jpg',
      title: 'Hubble Space Telescope',
      pageUrl: 'https://en.wikipedia.org/wiki/Hubble_Space_Telescope',
      caption: 'Hubble Space Telescope · orbital observatory in LEO',
    })
  })

  it('skips SVG logos and off-topic thumbnails when matching active satellites', async () => {
    const fetchSpy = vi.spyOn(globalThis, 'fetch').mockResolvedValueOnce({
      ok: true,
      json: async () => ({
        query: {
          pages: {
            10: {
              index: 0,
              title: 'Starlink',
              thumbnail: { source: 'https://thumb.wikimedia.org/Starlink_Logo_2024.svg.png' },
            },
            11: {
              index: 1,
              title: 'List of Starlink launches',
              thumbnail: { source: 'https://thumb.wikimedia.org/Falcon_9_Starlink_Launch.jpg' },
            },
          },
        },
      }),
    })

    const photo = await fetchSatellitePhoto({ id: '44713', name: 'STARLINK-1008' })

    expect(fetchSpy).toHaveBeenCalledTimes(1)
    expect(photo.src).toBe('https://thumb.wikimedia.org/Falcon_9_Starlink_Launch.jpg')
    expect(photo.caption).toBe('List of Starlink launches · matched for STARLINK-1008')
  })

  it('returns null gracefully on rate limit or HTTP errors', async () => {
    vi.spyOn(globalThis, 'fetch').mockResolvedValueOnce({ ok: false, status: 429 })

    await expect(fetchSatellitePhoto({ id: '25544', name: 'ISS (ZARYA)' })).resolves.toBeNull()
  })
})
