import { itinerary } from '../data/itinerary'
import { tripConfig } from '../data/tripConfig'
import type { CostRange, ItineraryDay } from '../types/itinerary'

const atTripTimezone = (date: string, time: string) => {
  const probe = new Date(`${date}T12:00:00Z`)
  const offset = new Intl.DateTimeFormat('en-US', { timeZone: tripConfig.timezone, timeZoneName: 'shortOffset' }).formatToParts(probe).find(part => part.type === 'timeZoneName')?.value || 'GMT'
  const match = offset.match(/GMT([+-]\d{1,2})(?::(\d{2}))?/)
  const zoneOffset = match ? `${match[1].padStart(3, '0')}:${match[2] || '00'}` : 'Z'
  return new Date(`${date}T${time}:00${zoneOffset}`)
}
export const tripStart = atTripTimezone(tripConfig.startDate, '00:00')
export const tripEnd = atTripTimezone(tripConfig.endDate, '23:59:59')
export const dayDate = (date: string) => new Date(`${date}T12:00:00`)
export const weekday = (date: string) => new Intl.DateTimeFormat('en-AU', { weekday: 'long', timeZone: tripConfig.timezone }).format(dayDate(date))
export const formatDate = (date: string, options: Intl.DateTimeFormatOptions = { day: 'numeric', month: 'long' }) => new Intl.DateTimeFormat('en-AU', { ...options, timeZone: tripConfig.timezone }).format(dayDate(date))
export const money = (amount: number) => new Intl.NumberFormat(tripConfig.currencyLocale, { style: 'currency', currency: tripConfig.currency, maximumFractionDigits: 0 }).format(amount)
export const durationDays = Math.round((dayDate(tripConfig.endDate).getTime() - dayDate(tripConfig.startDate).getTime()) / 86_400_000) + 1
export const nightCount = Math.round((dayDate(tripConfig.endDate).getTime() - dayDate(tripConfig.startDate).getTime()) / 86_400_000)
export const destinationCount = new Set(itinerary.flatMap(day => day.activities.map(activity => activity.destination).filter(place => !['Melbourne', 'Bundoora, Victoria', 'Melbourne CBD'].includes(place)))).size
export const dayBudgetTotal = (day: ItineraryDay): CostRange => Object.values(day.budget).reduce((total, range) => ({ min: total.min + range.min, max: total.max + range.max }), { min: 0, max: 0 })
export const melbourneDate = (date = new Date()) => {
  const parts = new Intl.DateTimeFormat('en-AU', { timeZone: tripConfig.timezone, year: 'numeric', month: '2-digit', day: '2-digit' }).formatToParts(date)
  const part = (type: Intl.DateTimeFormatPartTypes) => parts.find(item => item.type === type)?.value || ''
  return `${part('year')}-${part('month')}-${part('day')}`
}
export const mapsUrl = (waypoints: string[], end: string = tripConfig.homeBase, mode: 'driving' | 'transit' = 'driving') => {
  const places = [tripConfig.homeBase, ...waypoints, end]
  const params = new URLSearchParams({ api: '1', origin: places[0], destination: places[places.length - 1], travelmode: mode })
  if (places.length > 2) params.set('waypoints', places.slice(1, -1).join('|'))
  return `https://www.google.com/maps/dir/?${params.toString()}`
}
export const formatCountdown = (milliseconds: number) => {
  const totalSeconds = Math.max(0, Math.floor(milliseconds / 1000))
  const days = Math.floor(totalSeconds / 86400)
  const hours = Math.floor((totalSeconds % 86400) / 3600)
  return { days, hours }
}
