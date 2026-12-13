export type DayCategory = 'arrival' | 'celebration' | 'wildlife' | 'city' | 'shopping' | 'dining' | 'fireworks' | 'aquarium' | 'coast' | 'relaxation' | 'railway' | 'science' | 'departure'
export type BookingStatus = 'confirmed' | 'booking-required' | 'pending' | 'optional' | 'free'
export type Activity = {
  id: string
  time: string
  title: string
  description?: string
  destination: string
  category: DayCategory
  bookingStatus: BookingStatus
  bookingUrl?: string
  officialUrl?: string
  optional?: boolean
}
export type ItineraryDay = {
  id: string
  date: string
  title: string
  description: string
  category: DayCategory
  image?: string
  highlights: string[]
  activities: Activity[]
  transport?: string
  travelNote?: string
  mapWaypoints: string[]
  mapEnd?: string
  mapMode?: 'driving' | 'transit'
  privateNotes?: string
}
