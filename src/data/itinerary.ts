import type { ItineraryDay } from '../types/itinerary'

// The supplied brief included the trip overview only. Timings and amounts below
// are clearly provisional planning estimates and should be reviewed before booking.
export const itinerary: ItineraryDay[] = [
  {
    id: 'arrival', date: '2026-12-25', title: 'A Christmas arrival',
    description: 'Land in Melbourne, settle in and ease into the summer holiday together.',
    category: 'arrival', highlights: ['Airport arrival', 'Bundoora home base', 'A relaxed first evening'],
    activities: [
      { id: 'arrival-flight', time: 'Afternoon', title: 'Arrive in Melbourne', destination: 'Melbourne Airport', category: 'arrival', bookingStatus: 'pending' },
      { id: 'arrival-transfer', time: 'Later', title: 'Travel to Bundoora', destination: 'Bundoora, Victoria', category: 'arrival', bookingStatus: 'pending' },
      { id: 'arrival-evening', time: 'Evening', title: 'Unpack & unwind', description: 'Keep the first night flexible after the journey.', destination: 'Bundoora, Victoria', category: 'relaxation', bookingStatus: 'free' },
    ], transport: 'Airport transfer', mapWaypoints: ['Melbourne Airport'], budget: { attractions: { min: 0, max: 0 }, dining: { min: 0, max: 0 }, transportation: { min: 0, max: 180 }, optional: { min: 0, max: 0 } },
    travelNote: 'Christmas Day hours and transport availability can vary. Confirm the arrival transfer closer to departure.',
  },
  {
    id: 'boxing-day', date: '2026-12-26', title: 'A little sparkle & a birthday',
    description: 'A relaxed city wander for Boxing Day shopping, followed by a family birthday celebration.',
    category: 'celebration', highlights: ['Boxing Day atmosphere', 'City shopping', 'Birthday party'],
    activities: [
      { id: 'boxing-city', time: 'Late morning', title: 'Head into the city', destination: 'Melbourne CBD', category: 'shopping', bookingStatus: 'free' },
      { id: 'boxing-shopping', time: 'Afternoon', title: 'Boxing Day shopping', description: 'Choose a few favourite city stores and enjoy the festive buzz.', destination: 'Melbourne CBD', category: 'shopping', bookingStatus: 'optional' },
      { id: 'boxing-birthday', time: 'Evening', title: 'Birthday party', destination: 'Melbourne', category: 'celebration', bookingStatus: 'pending' },
    ], transport: 'Public transport or car', mapWaypoints: ['Melbourne CBD'], budget: { attractions: { min: 0, max: 0 }, dining: { min: 80, max: 140 }, transportation: { min: 0, max: 80 }, optional: { min: 0, max: 200 } },
    travelNote: 'Holiday opening hours and public transport timetables may differ.',
  },
  {
    id: 'wildlife', date: '2026-12-27', title: 'The gentle giants',
    description: 'A day among Australian wildlife, with time to spot kangaroos and koalas.',
    category: 'wildlife', image: 'wildlife.webp', highlights: ['Kangaroos', 'Koalas', 'A little fresh air'],
    activities: [
      { id: 'wildlife-drive', time: 'Morning', title: 'Drive out from Bundoora', destination: 'Wildlife park near Melbourne', category: 'wildlife', bookingStatus: 'pending' },
      { id: 'wildlife-visit', time: 'Late morning', title: 'Meet native wildlife', description: 'The exact park is to be confirmed.', destination: 'Wildlife park near Melbourne', category: 'wildlife', bookingStatus: 'pending' },
      { id: 'wildlife-return', time: 'Afternoon', title: 'Return to Bundoora', destination: 'Bundoora, Victoria', category: 'relaxation', bookingStatus: 'free' },
    ], transport: 'Car · allow roughly 1-2 hours each way depending on park', mapWaypoints: ['Wildlife park near Melbourne'], budget: { attractions: { min: 100, max: 200 }, dining: { min: 0, max: 0 }, transportation: { min: 0, max: 80 }, optional: { min: 0, max: 40 } },
    travelNote: 'Park not yet specified in the supplied overview; confirm venue, opening times and animal experiences before booking.',
  },
  {
    id: 'eureka', date: '2026-12-28', title: 'Above the city, beyond the ordinary',
    description: 'A Melbourne city day that builds to sunset views and a special dinner at Eureka 89.',
    category: 'dining', highlights: ['Melbourne CBD', 'Melbourne Skydeck', 'Eureka 89 dinner'],
    activities: [
      { id: 'eureka-cbd', time: 'Late morning', title: 'Explore the city centre', destination: 'Melbourne CBD', category: 'city', bookingStatus: 'free' },
      { id: 'eureka-skydeck', time: 'Late afternoon', title: 'Melbourne Skydeck', destination: 'Melbourne Skydeck, Southbank', category: 'city', bookingStatus: 'booking-required', bookingUrl: 'https://www.melbourneskydeck.com.au/', officialUrl: 'https://www.melbourneskydeck.com.au/' },
      { id: 'eureka-dinner', time: 'Evening', title: 'Dinner at Eureka 89', destination: 'Eureka 89, Southbank', category: 'dining', bookingStatus: 'booking-required', bookingUrl: 'https://www.eureka89.com.au/', officialUrl: 'https://www.eureka89.com.au/' },
    ], transport: 'Public transport or car', mapWaypoints: ['Melbourne CBD', 'Melbourne Skydeck', 'Eureka 89'], budget: { attractions: { min: 150, max: 280 }, dining: { min: 230, max: 500 }, transportation: { min: 0, max: 80 }, optional: { min: 0, max: 40 } },
    travelNote: 'A dinner reservation and Skydeck tickets are recommended. Restaurant dress code and menu details should be checked at booking.',
  },
  {
    id: 'market', date: '2026-12-29', title: 'Market mornings & city discoveries',
    description: 'Browse the Queen Victoria Market and leave room for more favourite Melbourne finds.',
    category: 'shopping', image: 'market.webp', highlights: ['Queen Victoria Market', 'Local produce', 'A flexible shopping afternoon'],
    activities: [
      { id: 'market-qvm', time: 'Morning', title: 'Queen Victoria Market', destination: 'Queen Victoria Market', category: 'shopping', bookingStatus: 'free', officialUrl: 'https://qvm.com.au/' },
      { id: 'market-lunch', time: 'Lunch', title: 'Market lunch & a wander', destination: 'Queen Victoria Market', category: 'dining', bookingStatus: 'optional' },
      { id: 'market-shopping', time: 'Afternoon', title: 'Continue exploring the city', destination: 'Melbourne CBD', category: 'shopping', bookingStatus: 'optional' },
    ], transport: 'Public transport or car', mapWaypoints: ['Queen Victoria Market', 'Melbourne CBD'], budget: { attractions: { min: 0, max: 0 }, dining: { min: 40, max: 120 }, transportation: { min: 0, max: 40 }, optional: { min: 20, max: 200 } },
    travelNote: 'Queen Victoria Market trading days can change over the holiday period; check the official calendar before travelling.',
  },
  {
    id: 'yarra-valley', date: '2026-12-30', title: 'A country afternoon, a table of friends',
    description: 'Take in the rolling landscapes of the Yarra Valley before gathering with friends.',
    category: 'dining', image: 'yarra-valley.webp', highlights: ['Yarra Valley scenery', 'Friends’ gathering', 'An unhurried day out'],
    activities: [
      { id: 'yarra-drive', time: 'Late morning', title: 'Journey to the Yarra Valley', destination: 'Yarra Valley, Victoria', category: 'city', bookingStatus: 'pending' },
      { id: 'yarra-time', time: 'Afternoon', title: 'Enjoy the valley', description: 'The exact stops are to be decided.', destination: 'Yarra Valley, Victoria', category: 'relaxation', bookingStatus: 'optional' },
      { id: 'yarra-friends', time: 'Evening', title: 'Gather with friends', destination: 'Yarra Valley, Victoria', category: 'dining', bookingStatus: 'pending' },
    ], transport: 'Car · allow around 1-1.5 hours each way', mapWaypoints: ['Yarra Valley, Victoria'], budget: { attractions: { min: 0, max: 250 }, dining: { min: 120, max: 300 }, transportation: { min: 0, max: 100 }, optional: { min: 40, max: 50 } },
    travelNote: 'Venue and any winery visits remain unconfirmed. Arrange a designated driver if needed.',
  },
  {
    id: 'new-years-eve', date: '2026-12-31', title: 'A city that counts down together',
    description: 'Welcome the new year at Docklands, with a relaxed evening built around Melbourne’s fireworks.',
    category: 'fireworks', image: 'fireworks.webp', highlights: ['Docklands waterfront', 'New Year’s Eve', 'Fireworks'],
    activities: [
      { id: 'nye-early', time: 'Early evening', title: 'Arrive in Docklands', destination: 'Docklands, Melbourne', category: 'fireworks', bookingStatus: 'free' },
      { id: 'nye-countdown', time: 'Late evening', title: 'Find a viewing spot', description: 'Follow official event advice for viewing areas and road closures.', destination: 'Docklands, Melbourne', category: 'fireworks', bookingStatus: 'pending' },
      { id: 'nye-fireworks', time: 'Midnight', title: 'Celebrate the new year', destination: 'Docklands, Melbourne', category: 'fireworks', bookingStatus: 'free' },
    ], transport: 'Public transport · preferred for the city event', mapWaypoints: ['Docklands, Melbourne'], mapMode: 'transit', budget: { attractions: { min: 0, max: 0 }, dining: { min: 0, max: 80 }, transportation: { min: 20, max: 60 }, optional: { min: 20, max: 80 } },
    travelNote: 'Event arrangements, viewing zones and transport timetables may be announced closer to the date. Keep plans flexible.',
  },
  {
    id: 'aquarium', date: '2027-01-01', title: 'A slower start to the new year',
    description: 'Ease into the new year with an underwater visit at SEA LIFE Melbourne Aquarium.',
    category: 'aquarium', image: 'aquarium.webp', highlights: ['A gentle New Year’s Day', 'SEA LIFE Melbourne', 'Underwater worlds'],
    activities: [
      { id: 'aquarium-morning', time: 'Late morning', title: 'Take it easy', destination: 'Bundoora, Victoria', category: 'relaxation', bookingStatus: 'free' },
      { id: 'aquarium-visit', time: 'Afternoon', title: 'SEA LIFE Melbourne Aquarium', destination: 'SEA LIFE Melbourne Aquarium', category: 'aquarium', bookingStatus: 'booking-required', bookingUrl: 'https://www.visitsealife.com/melbourne/', officialUrl: 'https://www.visitsealife.com/melbourne/' },
    ], transport: 'Public transport or car', mapWaypoints: ['SEA LIFE Melbourne Aquarium'], budget: { attractions: { min: 130, max: 240 }, dining: { min: 0, max: 0 }, transportation: { min: 0, max: 60 }, optional: { min: 0, max: 60 } },
    travelNote: 'Check New Year’s Day opening hours and book timed admission if required.',
  },
  {
    id: 'st-kilda', date: '2027-01-02', title: 'Salt air & a twilight surprise',
    description: 'Spend the day by the bay, from Brighton Beach to St Kilda’s evening penguin viewing.',
    category: 'coast', image: 'brighton.webp', highlights: ['Brighton Beach', 'St Kilda foreshore', 'Wild penguin viewing at twilight'],
    activities: [
      { id: 'beach-brighton', time: 'Morning', title: 'Brighton Beach', destination: 'Brighton Beach, Melbourne', category: 'coast', bookingStatus: 'free' },
      { id: 'beach-stkilda', time: 'Afternoon', title: 'St Kilda by the bay', destination: 'St Kilda, Melbourne', category: 'coast', bookingStatus: 'free' },
      { id: 'beach-penguins', time: 'Twilight', title: 'Look for the St Kilda penguins', description: 'Observe respectfully from public areas and follow local wildlife guidance.', destination: 'St Kilda Pier, Melbourne', category: 'wildlife', bookingStatus: 'free' },
    ], transport: 'Public transport or car', mapWaypoints: ['Brighton Beach', 'St Kilda Pier'], budget: { attractions: { min: 0, max: 0 }, dining: { min: 30, max: 120 }, transportation: { min: 0, max: 60 }, optional: { min: 30, max: 100 } },
    travelNote: 'Penguin sightings are wildlife encounters and are never guaranteed. Follow current access and conservation guidance.',
  },
  {
    id: 'friends', date: '2027-01-03', title: 'Room for the moments in between',
    description: 'A welcome pause for rest, pool time or a catch-up with friends.',
    category: 'relaxation', highlights: ['A slow morning', 'Time to recharge', 'Friends’ gathering'],
    activities: [
      { id: 'friends-rest', time: 'Morning', title: 'A slow start', destination: 'Bundoora, Victoria', category: 'relaxation', bookingStatus: 'free' },
      { id: 'friends-gathering', time: 'Afternoon', title: 'Catch up with friends', destination: 'Melbourne', category: 'dining', bookingStatus: 'pending' },
      { id: 'friends-evening', time: 'Evening', title: 'Keep the evening open', destination: 'Bundoora, Victoria', category: 'relaxation', bookingStatus: 'free' },
    ], transport: 'Flexible', mapWaypoints: [], budget: { attractions: { min: 0, max: 0 }, dining: { min: 40, max: 260 }, transportation: { min: 0, max: 60 }, optional: { min: 0, max: 40 } },
  },
  {
    id: 'puffing-billy', date: '2027-01-04', title: 'Into the green, by steam',
    description: 'Ride the much-loved Puffing Billy Railway, then stretch the afternoon at Emerald Lake Park.',
    category: 'railway', image: 'puffing-billy.webp', highlights: ['Puffing Billy Railway', 'Dandenong Ranges', 'Emerald Lake Park'],
    activities: [
      { id: 'billy-drive', time: 'Morning', title: 'Head to the Dandenong Ranges', destination: 'Belgrave, Victoria', category: 'railway', bookingStatus: 'pending' },
      { id: 'billy-railway', time: 'Late morning', title: 'Puffing Billy Railway', destination: 'Puffing Billy Railway, Belgrave', category: 'railway', bookingStatus: 'booking-required', bookingUrl: 'https://puffingbillyrailway.org.au/', officialUrl: 'https://puffingbillyrailway.org.au/' },
      { id: 'billy-emerald', time: 'Afternoon', title: 'Emerald Lake Park', destination: 'Emerald Lake Park, Emerald', category: 'relaxation', bookingStatus: 'free', officialUrl: 'https://www.emeraldlakepark.com.au/' },
    ], transport: 'Car · allow around 1-1.5 hours each way', mapWaypoints: ['Puffing Billy Railway, Belgrave', 'Emerald Lake Park, Emerald'], budget: { attractions: { min: 180, max: 400 }, dining: { min: 0, max: 60 }, transportation: { min: 0, max: 40 }, optional: { min: 0, max: 20 } },
    travelNote: 'Train tickets can sell out; confirm route, departure time and arrival buffer before booking.',
  },
  {
    id: 'scienceworks', date: '2027-01-05', title: 'Curiosity, then one last dinner',
    description: 'Spend the day experimenting at Scienceworks and gather for a final Melbourne dinner.',
    category: 'science', image: 'scienceworks.webp', highlights: ['Scienceworks', 'Hands-on discovery', 'Farewell dinner'],
    activities: [
      { id: 'scienceworks-visit', time: 'Late morning', title: 'Scienceworks', destination: 'Scienceworks, Spotswood', category: 'science', bookingStatus: 'pending', officialUrl: 'https://museumsvictoria.com.au/scienceworks/' },
      { id: 'scienceworks-dinner', time: 'Evening', title: 'Farewell dinner', destination: 'Melbourne', category: 'dining', bookingStatus: 'pending' },
    ], transport: 'Car or public transport', mapWaypoints: ['Scienceworks, Spotswood', 'Melbourne'], budget: { attractions: { min: 80, max: 180 }, dining: { min: 100, max: 280 }, transportation: { min: 0, max: 60 }, optional: { min: 0, max: 40 } },
    travelNote: 'Confirm museum hours, any ticketed exhibitions and the dinner venue.',
  },
  {
    id: 'departure', date: '2027-01-06', title: 'Until next time, Melbourne',
    description: 'Pack the last few memories and make the journey back to Auckland.',
    category: 'departure', highlights: ['Check out', 'Melbourne Airport', 'Homeward bound'],
    activities: [
      { id: 'departure-pack', time: 'Morning', title: 'Pack & check out', destination: 'Bundoora, Victoria', category: 'departure', bookingStatus: 'pending' },
      { id: 'departure-airport', time: 'Allow a generous buffer', title: 'Travel to Melbourne Airport', destination: 'Melbourne Airport', category: 'departure', bookingStatus: 'pending' },
    ], transport: 'Airport transfer', mapWaypoints: [], mapEnd: 'Melbourne Airport', budget: { attractions: { min: 0, max: 0 }, dining: { min: 0, max: 0 }, transportation: { min: 0, max: 180 }, optional: { min: 0, max: 0 } },
    travelNote: 'Flight details and references are intentionally not published. Allow extra time for holiday traffic.',
  },
]
