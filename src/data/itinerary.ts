import type { ItineraryDay } from '../types/itinerary'

export const itinerary: ItineraryDay[] = [
  {
    id: 'arrival', date: '2026-12-25', title: 'A Christmas arrival',
    description: 'Land at Melbourne Airport at 10:50pm, then make your way to the family home base.',
    category: 'arrival', highlights: ['10:50pm landing', 'Bundoora home base', 'A quiet first night'],
    activities: [
      { id: 'arrival-flight', time: '10:50pm', title: 'Land in Melbourne', destination: 'Melbourne Airport', category: 'arrival', bookingStatus: 'confirmed' },
      { id: 'arrival-transfer', time: 'After landing', title: 'Travel to Bundoora', description: 'Allow time for baggage collection and the airport transfer.', destination: 'Bundoora, Victoria', category: 'arrival', bookingStatus: 'pending' },
      { id: 'arrival-evening', time: 'Evening', title: 'Unpack & unwind', description: 'Keep the first night flexible after the journey.', destination: 'Bundoora, Victoria', category: 'relaxation', bookingStatus: 'free' },
    ], transport: 'Airport transfer', mapWaypoints: ['Melbourne Airport'],
    travelNote: 'Christmas Day hours and transport availability can vary. Confirm the arrival transfer closer to departure.',
  },
  {
    id: 'boxing-day', date: '2026-12-26', title: 'A birthday in Clyde North',
    description: 'Keep the day relaxed before the confirmed family birthday party in Clyde North.',
    category: 'celebration', highlights: ['Boxing Day atmosphere', 'City shopping', 'Birthday party'],
    activities: [
      { id: 'boxing-city', time: 'Late morning', title: 'Head into the city', destination: 'Melbourne CBD', category: 'shopping', bookingStatus: 'free' },
      { id: 'boxing-shopping', time: 'Afternoon', title: 'Boxing Day shopping', description: 'Choose a few favourite city stores and enjoy the festive buzz.', destination: 'Melbourne CBD', category: 'shopping', bookingStatus: 'optional' },
      { id: 'boxing-birthday', time: '7:00pm', title: 'Confirmed birthday party', destination: 'Clyde North, Victoria', category: 'celebration', bookingStatus: 'confirmed' },
    ], transport: 'Public transport or car', mapWaypoints: ['Melbourne CBD'],
    travelNote: 'Holiday opening hours and public transport timetables may differ.',
  },
  {
    id: 'wildlife', date: '2026-12-27', title: 'A day at Moonlit Sanctuary',
    description: 'Meet Australian wildlife at Moonlit Sanctuary Wildlife Conservation Park, with time to see kangaroos and koalas.',
    category: 'wildlife', image: 'wildlife.webp', highlights: ['Moonlit Sanctuary', 'Kangaroo watching', 'Koala watching'],
    activities: [
      { id: 'wildlife-drive', time: 'Morning', title: 'Drive to the sanctuary', destination: 'Moonlit Sanctuary, Pearcedale', category: 'wildlife', bookingStatus: 'pending' },
      { id: 'wildlife-visit', time: 'Daytime', title: 'Watch kangaroos and koalas', description: 'Explore the sanctuary and check the keeper talk schedule before your visit.', destination: 'Moonlit Sanctuary Wildlife Conservation Park', category: 'wildlife', bookingStatus: 'booking-required', bookingUrl: 'https://moonlitsanctuary.com.au/', officialUrl: 'https://moonlitsanctuary.com.au/' },
      { id: 'wildlife-return', time: 'Afternoon', title: 'Return to Bundoora', destination: 'Bundoora, Victoria', category: 'relaxation', bookingStatus: 'free' },
    ], transport: 'Car', mapWaypoints: ['Moonlit Sanctuary Wildlife Conservation Park, Pearcedale'],
    travelNote: 'Check the sanctuary’s opening hours and keeper talk schedule before setting off.',
  },
  {
    id: 'eureka', date: '2026-12-28', title: 'Above the city, beyond the ordinary',
    description: 'A Melbourne city day that builds to sunset views and a special dinner at Eureka 89.',
    category: 'dining', highlights: ['Melbourne CBD', 'Melbourne Skydeck', 'Eureka 89 dinner'],
    activities: [
      { id: 'eureka-cbd', time: 'Late morning', title: 'Explore the city centre', destination: 'Melbourne CBD', category: 'city', bookingStatus: 'free' },
      { id: 'eureka-skydeck', time: 'Late afternoon', title: 'Melbourne Skydeck', destination: 'Melbourne Skydeck, Southbank', category: 'city', bookingStatus: 'booking-required', bookingUrl: 'https://www.melbourneskydeck.com.au/', officialUrl: 'https://www.melbourneskydeck.com.au/' },
      { id: 'eureka-dinner', time: 'Evening', title: 'Dinner at Eureka 89', destination: 'Eureka 89, Southbank', category: 'dining', bookingStatus: 'booking-required', bookingUrl: 'https://www.eureka89.com.au/', officialUrl: 'https://www.eureka89.com.au/' },
    ], transport: 'Public transport or car', mapWaypoints: ['Melbourne CBD', 'Melbourne Skydeck', 'Eureka 89'],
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
    ], transport: 'Public transport or car', mapWaypoints: ['Queen Victoria Market', 'Melbourne CBD'],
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
    ], transport: 'Car · allow around 1-1.5 hours each way', mapWaypoints: ['Yarra Valley, Victoria'],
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
    ], transport: 'Public transport · preferred for the city event', mapWaypoints: ['Docklands, Melbourne'], mapMode: 'transit',
    travelNote: 'Event arrangements, viewing zones and transport timetables may be announced closer to the date. Keep plans flexible.',
  },
  {
    id: 'aquarium', date: '2027-01-01', title: 'A slower start to the new year',
    description: 'Ease into the new year with an underwater visit at SEA LIFE Melbourne Aquarium.',
    category: 'aquarium', image: 'aquarium.webp', highlights: ['A gentle New Year’s Day', 'SEA LIFE Melbourne', 'Underwater worlds'],
    activities: [
      { id: 'aquarium-morning', time: 'Late morning', title: 'Take it easy', destination: 'Bundoora, Victoria', category: 'relaxation', bookingStatus: 'free' },
      { id: 'aquarium-visit', time: 'Afternoon', title: 'SEA LIFE Melbourne Aquarium', destination: 'SEA LIFE Melbourne Aquarium', category: 'aquarium', bookingStatus: 'booking-required', bookingUrl: 'https://www.visitsealife.com/melbourne/', officialUrl: 'https://www.visitsealife.com/melbourne/' },
    ], transport: 'Public transport or car', mapWaypoints: ['SEA LIFE Melbourne Aquarium'],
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
    ], transport: 'Public transport or car', mapWaypoints: ['Brighton Beach', 'St Kilda Pier'],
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
    ], transport: 'Flexible', mapWaypoints: [],
  },
  {
    id: 'puffing-billy', date: '2027-01-04', title: 'Into the green, by steam',
    description: 'Ride the much-loved Puffing Billy Railway, then stretch the afternoon at Emerald Lake Park.',
    category: 'railway', image: 'puffing-billy.webp', highlights: ['Puffing Billy Railway', 'Dandenong Ranges', 'Emerald Lake Park'],
    activities: [
      { id: 'billy-drive', time: 'Morning', title: 'Head to the Dandenong Ranges', destination: 'Belgrave, Victoria', category: 'railway', bookingStatus: 'pending' },
      { id: 'billy-railway', time: 'Late morning', title: 'Puffing Billy Railway', destination: 'Puffing Billy Railway, Belgrave', category: 'railway', bookingStatus: 'booking-required', bookingUrl: 'https://puffingbillyrailway.org.au/', officialUrl: 'https://puffingbillyrailway.org.au/' },
      { id: 'billy-emerald', time: 'Afternoon', title: 'Emerald Lake Park', destination: 'Emerald Lake Park, Emerald', category: 'relaxation', bookingStatus: 'free', officialUrl: 'https://www.emeraldlakepark.com.au/' },
    ], transport: 'Car · allow around 1-1.5 hours each way', mapWaypoints: ['Puffing Billy Railway, Belgrave', 'Emerald Lake Park, Emerald'],
    travelNote: 'Train tickets can sell out; confirm route, departure time and arrival buffer before booking.',
  },
  {
    id: 'scienceworks', date: '2027-01-05', title: 'Curiosity, then one last dinner',
    description: 'Spend the day experimenting at Scienceworks and gather for a final Melbourne dinner.',
    category: 'science', image: 'scienceworks.webp', highlights: ['Scienceworks', 'Hands-on discovery', 'Farewell dinner'],
    activities: [
      { id: 'scienceworks-visit', time: 'Late morning', title: 'Scienceworks', destination: 'Scienceworks, Spotswood', category: 'science', bookingStatus: 'pending', officialUrl: 'https://museumsvictoria.com.au/scienceworks/' },
      { id: 'scienceworks-dinner', time: 'Evening', title: 'Farewell dinner', destination: 'Melbourne', category: 'dining', bookingStatus: 'pending' },
    ], transport: 'Car or public transport', mapWaypoints: ['Scienceworks, Spotswood', 'Melbourne'],
    travelNote: 'Confirm museum hours, any ticketed exhibitions and the dinner venue.',
  },
  {
    id: 'departure', date: '2027-01-06', title: 'Until next time, Melbourne',
    description: 'Pack the last few memories and make the journey back to Auckland.',
    category: 'departure', highlights: ['Check out', 'Melbourne Airport', 'Homeward bound'],
    activities: [
      { id: 'departure-pack', time: 'Evening', title: 'Pack & check out', destination: 'Bundoora, Victoria', category: 'departure', bookingStatus: 'pending' },
      { id: 'departure-airport', time: 'Before departure', title: 'Travel to Melbourne Airport', destination: 'Melbourne Airport', category: 'departure', bookingStatus: 'pending' },
      { id: 'departure-flight', time: '11:50pm', title: 'Depart Melbourne', destination: 'Melbourne Airport', category: 'departure', bookingStatus: 'confirmed' },
    ], transport: 'Airport transfer', mapWaypoints: [], mapEnd: 'Melbourne Airport',
    travelNote: 'Allow extra time for holiday traffic and airport check-in.',
  },
]
